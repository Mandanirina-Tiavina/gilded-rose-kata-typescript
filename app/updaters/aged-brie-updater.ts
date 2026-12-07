import { Item } from '../item';
import { ItemUpdater } from './item-updater';

const MAX_QUALITY = 50;

export class AgedBrieUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn -= 1;

    const increase = item.sellIn < 0 ? 2 : 1;
    item.quality = Math.min(MAX_QUALITY, item.quality + increase);
  }
}
