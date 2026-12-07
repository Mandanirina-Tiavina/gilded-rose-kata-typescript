import { Item } from '../item';
import { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

export class BackstagePassUpdater implements ItemUpdater {
  update(item: Item): void {
    item.sellIn -= 1;

    if (item.sellIn < 0) {
      item.quality = MIN_QUALITY;
      return;
    }

    let increase = 1;

    if (item.sellIn < 10) {
      increase += 1;
    }

    if (item.sellIn < 5) {
      increase += 1;
    }

    item.quality = Math.min(MAX_QUALITY, item.quality + increase);
  }
}
