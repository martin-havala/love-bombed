import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
} from '@angular/core';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrl: './intro.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IntroComponent {
  private storage = inject(StorageService);

  start = output();
  hasNotes = computed(
    () =>
      this.storage.diaryItems().length > 0 ||
      this.storage.checklistItems().some((item) => item.checked)
  );
}
