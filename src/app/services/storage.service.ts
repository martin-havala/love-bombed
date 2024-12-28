import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { getChecklistItems } from '../constants/checklist-item';
import { ChecklistItem } from '../models/model';

@Injectable({ providedIn: 'root', deps: [HttpClient] })
export class StorageService {
  http = inject(HttpClient);
  checklistItems = signal<ChecklistItem[]>([]);

  constructor() {
    this.init();
  }

  async init() {
    this.checklistItems.set(
      Object.entries(getChecklistItems()).reduce((acc, [id, item]) => {
        acc.push({
          ...(item as unknown as ChecklistItem),
          id,
          checked: false,
        });
        return acc;
      }, [] as ChecklistItem[])
    );
  }
}
