import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  signal,
} from '@angular/core';
import { DiaryItem } from '../../models/model';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-diary-item',
  imports: [DatePipe],
  templateUrl: './diary-item.component.html',
  styleUrl: './diary-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DiaryItemComponent {
  @Input({ required: true }) item!: DiaryItem;

  private storage = inject(StorageService);
  confirming = signal(false);
  deleteLabel = $localize`Delete diary entry`;
  cancelLabel = $localize`Keep diary entry`;

  remove() {
    this.storage.removeDiaryItem(this.item);
  }
}
