import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
  'Conjured Mana Cake',
];

const DAYS = 3;
const SELL_IN_MIN = -2;
const SELL_IN_MAX = 15;
const QUALITY_MIN = 0;
const QUALITY_MAX = 50;
const SULFURAS_QUALITY = 80;

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);
  let line = `${name}, ${sellIn}, ${quality}`;

  for (let day = 1; day <= DAYS; day += 1) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }

  return `${line}\n`;
}

function simulate(): string {
  let output = '';

  for (const name of NAMES) {
    for (let sellIn = SELL_IN_MIN; sellIn <= SELL_IN_MAX; sellIn += 1) {
      for (let quality = QUALITY_MIN; quality <= QUALITY_MAX; quality += 1) {
        output += simulateOne(name, sellIn, quality);
      }
    }
  }

  for (let sellIn = SELL_IN_MIN; sellIn <= SELL_IN_MAX; sellIn += 1) {
    output += simulateOne('Sulfuras, Hand of Ragnaros', sellIn, SULFURAS_QUALITY);
  }

  return output;
}

describe('golden master', () => {
  it('matches the initial behavior', () => {
    const actual = simulate();
    const file = path.resolve(process.cwd(), 'test/fixtures/golden-master.txt');

    if (process.env.GOLDEN_MASTER_UPDATE === '1') {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, actual);
    }

    const expected = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

    expect(actual).toBe(expected);
  });
});
