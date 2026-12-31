import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
} from '@angular/core';
import { ChecklistItem } from '../../models/model';
import { StorageService } from '../../services/storage.service';
import { DiaryItemComponent } from '../diary-item/diary-item.component';

@Component({
  selector: 'app-checklist-item',
  imports: [DiaryItemComponent],
  templateUrl: './checklist-item.component.html',
  styleUrl: './checklist-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChecklistItemComponent {
  @Input({ required: true }) item!: ChecklistItem;
  @Input({ required: true }) showDiary = false;

  storage = inject(StorageService);

  get diaryItems() {
    return this.storage
      .diaryItems()
      .filter((entry) => entry.itemId === this.item.id);
  }

  addEntry(event: Event, date: string, time: string, note: string) {
    event.preventDefault();
    if (!note.trim()) return;
    this.storage.addDiaryItem({
      itemId: this.item.id,
      note: note.trim(),
      messageDate: time ? `${date}T${time}` : date,
      creationDate: new Date().toISOString(),
    });
    (event.target as HTMLFormElement).reset();
  }
}
