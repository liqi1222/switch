import sys
import unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'reference-research'))
from collect_encounters import parse_weakness, refresh_rows

class WeaknessParserTest(unittest.TestCase):
    def test_plural_weapons(self):
        self.assertEqual(parse_weakness('Swords, Polearms, Axes, Staves, and Fire'), ['剑','枪','斧','杖','火'])
    def test_singular_and_plural_same_canonical_result(self):
        self.assertEqual(parse_weakness('Sword, Daggers, Bows, Staff, Ice, Lightning'), ['剑','短剑','弓','杖','冰','雷'])
    def test_restore_previously_skipped_plural_only_row(self):
        page=refresh_rows({'text':'Ravus Guard I - Weak to Swords, Daggers, and Axes','enemies':[]})
        self.assertEqual(page['enemies'][0]['weakness'], ['剑','短剑','斧'])
    def test_element_boundaries(self):
        self.assertEqual(parse_weakness('Lightning and Dark'), ['雷','暗'])

if __name__ == '__main__': unittest.main()
