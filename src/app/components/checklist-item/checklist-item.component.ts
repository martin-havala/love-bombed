import { DatePipe, formatDate } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Input,
  signal,
} from '@angular/core';
import { getCategories } from '../../constants/categories';
import { ChecklistItem } from '../../models/model';
import { StorageService } from '../../services/storage.service';
import { DiaryItemComponent } from '../diary-item/diary-item.component';

/** The last seven days as local `yyyy-MM-dd`, ending with today. */
function lastWeek() {
  const now = new Date();
  return [6, 5, 4, 3, 2, 1, 0].map((ago) =>
    formatDate(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago),
      'yyyy-MM-dd',
      'en-US'
    )
  );
}

@Component({
  selector: 'app-checklist-item',
  imports: [DiaryItemComponent, DatePipe],
  templateUrl: './checklist-item.component.html',
  styleUrl: './checklist-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChecklistItemComponent {
  @Input({ required: true }) item!: ChecklistItem;
  @Input({ required: true }) showDiary = false;
  @Input() showExamples = true;

  storage = inject(StorageService);
  lockedHint = $localize`Stays ticked while it has entries`;
  days = signal(lastWeek());
  date = signal(this.days()[6]);
  hours = Array.from({ length: 24 }, (_, i) => `${i}`.padStart(2, '0'));
  minutes = this.hours.slice(0, 12).map((i) => `${+i * 5}`.padStart(2, '0'));
  hour = signal<string | undefined>(undefined);
  minute = signal('00');
  isOlder = computed(() => !this.days().includes(this.date()));

  get category() {
    return getCategories().find(({ id }) => id === this.item.category)!;
  }

  get diaryItems() {
    return this.storage
      .diaryItems()
      .filter((entry) => entry.itemId === this.item.id);
  }

  toggleHour(hour: string) {
    this.hour.set(this.hour() === hour ? undefined : hour);
  }

  reset() {
    this.days.set(lastWeek());
    this.date.set(this.days()[6]);
    this.hour.set(undefined);
    this.minute.set('00');
  }

  addEntry(event: Event, entry: HTMLTextAreaElement) {
    event.preventDefault();
    const note = entry.value.trim();
    if (!note) return;
    this.storage.addDiaryItem({
      itemId: this.item.id,
      note,
      messageDate: this.date(),
      time: this.hour() && `${this.hour()}:${this.minute()}`,
      creationDate: new Date().toISOString(),
    });
    entry.value = '';
    this.reset();
  }
}
