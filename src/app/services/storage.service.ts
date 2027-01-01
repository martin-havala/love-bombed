import { computed, Injectable, signal } from '@angular/core';
import { getChecklistItems } from '../constants/checklist-item';
import { getPartsOfDay } from '../constants/part-of-day';
import { ChecklistItem, DiaryItem, ViewSettings } from '../models/model';

const STORAGE_KEY = 'love-bombed';

interface StoredState {
  checked: ChecklistItem['id'][];
  diary: DiaryItem[];
  view: ViewSettings;
}

const partIndex = (item: DiaryItem) =>
  getPartsOfDay().findIndex((part) => part.id === item.partOfDay);

function load(): StoredState {
  const empty = {
    checked: [],
    diary: [],
    view: { byCategory: false, tickedFirst: false, showExamples: false },
  };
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
      .map((item) => {
        const { checked, diary } = this.state();
        // A noted occurrence means it happened, so a sign with entries is always ticked.
        const entries = diary.filter((entry) => entry.itemId === item.id).length;
        return {
          ...item,
          checked: entries > 0 || checked.includes(item.id),
          points: item.weight + entries,
        };
      })
      .sort((a, b) => b.weight - a.weight)
  );
  diaryItems = computed(() =>
    [...this.state().diary].sort(
      (a, b) =>
        a.messageDate.localeCompare(b.messageDate) ||
        partIndex(a) - partIndex(b)
    )
  );
  view = computed(() => this.state().view);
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

  addDiaryItem(item: DiaryItem) {
    this.save({ ...this.state(), diary: [...this.state().diary, item] });
  }

  removeDiaryItem(item: DiaryItem) {
    this.save({
      ...this.state(),
      diary: this.state().diary.filter((other) => other !== item),
    });
  }

  setView(change: Partial<ViewSettings>) {
    this.save({ ...this.state(), view: { ...this.view(), ...change } });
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
