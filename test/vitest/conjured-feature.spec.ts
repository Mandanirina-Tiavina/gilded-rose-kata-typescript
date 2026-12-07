import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

describe.skip('Conjured feature', () => {
  it('loses two quality per day', () => {
    const item = new Item('Conjured Mana Cake', 10, 20);
    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(18);
  });

  it('loses four quality once past the sell-by date', () => {
    const item = new Item('Conjured Mana Cake', 0, 20);
    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(16);
  });

  it('never lets quality become negative', () => {
    const item = new Item('Conjured Mana Cake', 5, 1);
    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(0);
  });

  it('recognizes any item whose name starts with Conjured', () => {
    const item = new Item('Conjured Elixir of the Mongoose', 5, 10);
    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(8);
  });
});
