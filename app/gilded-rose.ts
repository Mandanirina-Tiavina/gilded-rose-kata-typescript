import { Item } from './item';
import { ItemUpdaterResolver } from './updaters/item-updater-resolver';

export { Item };

export class GildedRose {
  items: Array<Item>;
  private readonly updaterResolver: ItemUpdaterResolver;

  constructor(items = [] as Array<Item>) {
    this.items = items;
    this.updaterResolver = new ItemUpdaterResolver();
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterResolver.resolve(item).update(item);
    }

    return this.items;
  }
}
