import { Item } from '../item';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterResolver {
  resolve(item: Item): ItemUpdater {
    switch (item.name) {
      case 'Aged Brie':
        return new AgedBrieUpdater();
      case 'Backstage passes to a TAFKAL80ETC concert':
        return new BackstagePassUpdater();
      case 'Sulfuras, Hand of Ragnaros':
        return new SulfurasUpdater();
      default:
        return new DegradingItemUpdater();
    }
  }
}
