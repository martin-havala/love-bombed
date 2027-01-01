import { computed, Injectable, signal } from '@angular/core';
import { getChecklistItems } from '../constants/checklist-item';
import { getPartsOfDay } from '../constants/part-of-day';
import { ChecklistItem, DiaryItem } from '../models/model';

const STORAGE_KEY = 'love-bombed';

interface StoredState {
  checked: ChecklistItem['id'][];
  diary: DiaryItem[];
}

const partIndex = (item: DiaryItem) =>
  getPartsOfDay().findIndex((part) => part.id === item.partOfDay);

function load(): StoredState {
  const empty = { checked: [], diary: [] };
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    // Storage can be blocked by the browser; the first save then sets saveFailed.
    return empty;
  }
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private state = signal(load());

  checklistItems = computed<ChecklistItem[]>(() =>
    getChecklistItems()
      .map((item) => ({
        ...item,
        checked: this.state().checked.includes(item.id),
        // Repeats at most double a sign, so one repeated minor sign can't raise the top alarm.
        points:
          item.weight +
          Math.min(
            item.weight,
            this.state().diary.filter((entry) => entry.itemId === item.id).length
          ),
      }))
      .sort((a, b) => b.weight - a.weight)
  );
  diaryItems = computed(() =>
    [...this.state().diary].sort(
      (a, b) =>
        a.messageDate.localeCompare(b.messageDate) ||
        partIndex(a) - partIndex(b)
    )
  );
  saveFailed = signal(false);

  constructor() {
    // Without this, a second open tab would overwrite entries added in the first.
    window.addEventListener('storage', () => this.state.set(load()));
  }

  setChecked(id: ChecklistItem['id'], checked: boolean) {
    const others = this.state().checked.filter((other) => other !== id);
    this.save({
      ...this.state(),
      checked: checked ? [...others, id] : others,
    });
  }

  /** Also ticks the sign: a noted occurrence means it happened. */
  addDiaryItem(item: DiaryItem) {
    const { checked, diary } = this.state();
    this.save({
      checked: [...new Set([...checked, item.itemId])],
      diary: [...diary, item],
    });
  }

  removeDiaryItem(item: DiaryItem) {
    this.save({
      ...this.state(),
      diary: this.state().diary.filter((other) => other !== item),
    });
  }

  private save(state: StoredState) {
    this.state.set(state);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      this.saveFailed.set(false);
    } catch {
      this.saveFailed.set(true);
    }
  }
}
