const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const correctionModel = require('../八方旅人2/assets/corrections-model.js');
const correctionFile = path.join(root, '八方旅人2', 'data', 'name-corrections.js');
const correctionPrefix = 'window.OT2_NAME_CORRECTIONS = ';
const args = process.argv.slice(2);

function option(name, fallback) {
  const index = args.indexOf(`--${name}`);
  if (index >= 0 && args[index + 1]) return args[index + 1];
  const inline = args.find((arg) => arg.startsWith(`--${name}=`));
  return inline ? inline.slice(name.length + 3) : fallback;
}

const host = option('host', '127.0.0.1');
const port = Number(option('port', process.env.PORT || '7100'));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

function saveCorrections(request, response) {
  const localHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;
  const address = request.socket.remoteAddress;
  if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(address)) return json(response, 405, {});
  if (request.method !== 'POST') return json(response, 405, {});
  if (!localHost.test(request.headers.host) || request.headers.origin !== `http://${request.headers.host}`) {
    return json(response, 403, { error: '请直接从本地预览页面保存更正。' });
  }
  if (request.headers['content-type'] !== 'application/json') return json(response, 415, { error: '需要 JSON 数据。' });
  const limit = 256 * 1024;
  let size = 0;
  const chunks = [];
  request.on('data', (chunk) => {
    size += chunk.length;
    if (size <= limit) chunks.push(chunk);
  });
  request.on('end', () => {
    if (size > limit) return json(response, 413, { error: '本次修改数据过大。' });
    let changes;
    try {
      changes = correctionModel.clean(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    } catch {
      return json(response, 400, { error: '更正数据格式有误。' });
    }
    const temp = `${correctionFile}.${randomUUID()}.tmp`;
    try {
      const source = fs.readFileSync(correctionFile, 'utf8').trim();
      if (!source.startsWith(correctionPrefix) || !source.endsWith(';')) throw new Error('Invalid corrections file');
      const book = correctionModel.clean(JSON.parse(source.slice(correctionPrefix.length, -1)));
      const next = correctionModel.merge(book, changes);
      fs.writeFileSync(temp, `${correctionPrefix}${JSON.stringify(next, null, 2)};\n`, { flag: 'wx' });
      fs.renameSync(temp, correctionFile);
      return json(response, 200, { saved: true });
    } catch (error) {
      fs.rmSync(temp, { force: true });
      console.error('保存八方旅人2攻略更正失败', error);
      return json(response, 500, { error: '写入项目更正文件失败，请检查文件状态后重试。' });
    }
  });
}

const server = http.createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch (error) {
    response.writeHead(400).end('Bad request');
    return;
  }
  if (pathname === '/__ot2-corrections') {
    saveCorrections(request, response);
    return;
  }
  if (pathname === '/') {
    response.writeHead(302, { Location: `/${encodeURIComponent('八方旅人2')}/index.html` });
    response.end();
    return;
  }
  const file = path.resolve(root, `.${pathname}`);
  if (file !== root && !file.startsWith(root + path.sep)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache'
    });
    if (request.method === 'HEAD') response.end();
    else fs.createReadStream(file).pipe(response);
  });
});

server.listen(port, host, () => {
  console.log(`Switch 游戏攻略预览：http://${host}:${port}/`);
});
