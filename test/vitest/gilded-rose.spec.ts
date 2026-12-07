import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();

  return item;
}

function expectItemState(item: Item, expectedSellIn: number, expectedQuality: number): void {
  expect(item.sellIn).toBe(expectedSellIn);
  expect(item.quality).toBe(expectedQuality);
}

describe('GildedRose', () => {
  describe('normal items', () => {
    it('loses one quality and one sell-in day per day', () => {
      expectItemState(updateOnce('+5 Dexterity Vest', 10, 20), 9, 19);
    });

    it('loses two quality once past the sell-by date', () => {
      expectItemState(updateOnce('+5 Dexterity Vest', 0, 20), -1, 18);
    });

    it('keeps degrading twice as fast when already expired', () => {
      expectItemState(updateOnce('+5 Dexterity Vest', -5, 20), -6, 18);
    });

    it('never lets quality become negative', () => {
      expectItemState(updateOnce('+5 Dexterity Vest', 5, 0), 4, 0);
    });

    it('never lets expired quality become negative', () => {
      expectItemState(updateOnce('+5 Dexterity Vest', 0, 1), -1, 0);
      expectItemState(updateOnce('+5 Dexterity Vest', -1, 0), -2, 0);
    });

    it('treats an unknown item like a normal item', () => {
      expectItemState(updateOnce('Unknown Item', 10, 20), 9, 19);
    });
  });

  describe('Aged Brie', () => {
    it('gains one quality per day', () => {
      expectItemState(updateOnce('Aged Brie', 5, 10), 4, 11);
    });

    it('gains two quality once past the sell-by date', () => {
      expectItemState(updateOnce('Aged Brie', 0, 10), -1, 12);
    });

    it('never lets quality exceed fifty', () => {
      expectItemState(updateOnce('Aged Brie', 5, 50), 4, 50);
    });

    it('never lets expired quality exceed fifty', () => {
      expectItemState(updateOnce('Aged Brie', 0, 49), -1, 50);
      expectItemState(updateOnce('Aged Brie', -1, 50), -2, 50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes', () => {
      expectItemState(updateOnce('Sulfuras, Hand of Ragnaros', 0, 80), 0, 80);
    });

    it('never changes even with a negative sell-in value', () => {
      expectItemState(updateOnce('Sulfuras, Hand of Ragnaros', -1, 80), -1, 80);
    });
  });

  describe('Backstage passes', () => {
    it('gains one quality when more than ten days are left', () => {
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 15, 20), 14, 21);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 11, 20), 10, 21);
    });

    it('gains two quality when ten days or less are left', () => {
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 10, 20), 9, 22);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 6, 20), 5, 22);
    });

    it('gains three quality when five days or less are left', () => {
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 5, 20), 4, 23);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 1, 20), 0, 23);
    });

    it('drops to zero quality after the concert', () => {
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 0, 20), -1, 0);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', -1, 20), -2, 0);
    });

    it('never lets quality exceed fifty', () => {
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 15, 50), 14, 50);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 10, 49), 9, 50);
      expectItemState(updateOnce('Backstage passes to a TAFKAL80ETC concert', 5, 48), 4, 50);
    });
  });

  describe('Conjured items before the feature is implemented', () => {
    it('currently degrades like a normal item', () => {
      expectItemState(updateOnce('Conjured Mana Cake', 10, 20), 9, 19);
      expectItemState(updateOnce('Conjured Mana Cake', 0, 20), -1, 18);
    });
  });

  describe('inventory', () => {
    it('updates each item independently', () => {
      const items = [
        new Item('+5 Dexterity Vest', 10, 20),
        new Item('Aged Brie', 2, 0),
        new Item('Sulfuras, Hand of Ragnaros', 0, 80),
      ];

      new GildedRose(items).updateQuality();

      expectItemState(items[0], 9, 19);
      expectItemState(items[1], 1, 1);
      expectItemState(items[2], 0, 80);
    });

    it('degrades a normal item over several days across the sell-by date', () => {
      const item = new Item('+5 Dexterity Vest', 2, 10);
      const app = new GildedRose([item]);

      app.updateQuality();
      app.updateQuality();
      expectItemState(item, 0, 8);

      app.updateQuality();
      expectItemState(item, -1, 6);
    });

    it('supports an empty inventory', () => {
      const items: Array<Item> = [];

      new GildedRose(items).updateQuality();

      expect(items).toEqual([]);
    });
  });
});
