import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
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
  private storage = inject(StorageService);
  items = this.storage.checklistItems;
  saveFailed = this.storage.saveFailed;

  score = computed(() =>
    this.items().reduce((sum, item) => sum + (item.checked ? item.points : 0), 0)
  );

  // Diary entries make the score unlimited, so the bar (in %) flattens out but never gets stuck at full.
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
}
