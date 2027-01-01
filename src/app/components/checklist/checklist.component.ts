import {
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { getCategories } from '../../constants/categories';
import { StorageService } from '../../services/storage.service';
import { ChecklistItemComponent } from '../checklist-item/checklist-item.component';

@Component({
  selector: 'app-checklist',
  templateUrl: './checklist.component.html',
  styleUrl: './checklist.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChecklistItemComponent],
})
export class ChecklistComponent {
  private app = inject(ApplicationRef);
  private storage = inject(StorageService);
  items = this.storage.checklistItems;
  saveFailed = this.storage.saveFailed;

  byCategory = signal(false);
  /** The items come strongest first, which also holds within each category. */
  sortedItems = computed(() =>
    this.byCategory()
      ? getCategories().flatMap((category) =>
          this.items().filter((item) => item.category === category.id)
        )
      : this.items()
  );

  /** Points of the ticked signs, split into the signs themselves and the entries about them. */
  categories = computed(() =>
    getCategories().map((category) => {
      const ticked = this.items().filter(
        (item) => item.checked && item.category === category.id
      );
      const total = ticked.reduce((sum, item) => sum + item.points, 0);
      const signs = ticked.reduce((sum, item) => sum + item.weight, 0);
      return { ...category, total, signs, entries: total - signs };
    })
  );
  score = computed(() =>
    this.items().reduce((sum, item) => sum + (item.checked ? item.points : 0), 0)
  );

  // The score can go far beyond 10, so the bar (in %) flattens out but never gets stuck at full.
  level = computed(() => (100 * this.score()) / (this.score() + 5));

  // The limits match the bar colours in the template.
  verdict = computed(() => {
    const score = this.score();
    if (score >= 10) {
      return $localize`Stop and talk to someone you trust. Don't send money, documents or intimate pictures.`;
    }
    if (score >= 4) {
      return $localize`Several warning signs. Slow down and try the hints below.`;
    }
    if (score > 0) {
      return $localize`Could be nothing. Keep your eyes open and write things down.`;
    }
    return $localize`Tick whatever sounds familiar.`;
  });

  sort(byCategory: boolean) {
    if (
      !('startViewTransition' in document) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      this.byCategory.set(byCategory);
      return;
    }
    document.startViewTransition(() => {
      this.byCategory.set(byCategory);
      // The browser takes the "after" picture right away, so render now.
      this.app.tick();
    });
  }
}
