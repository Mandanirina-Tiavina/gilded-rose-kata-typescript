import { Item } from '../item';
import { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;

export class DegradingItemUpdater implements ItemUpdater {
  constructor(private readonly dailyRate: number = 1) {}

  update(item: Item): void {
    item.sellIn -= 1;

    const rate = item.sellIn < 0 ? this.dailyRate * 2 : this.dailyRate;
    item.quality = Math.max(MIN_QUALITY, item.quality - rate);
  }
}
