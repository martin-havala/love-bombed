export interface ChecklistItem {
  id: string;
  title: string;
  hint: string;
  contemplation?: string;
  checked: boolean;
}

export interface ChecklistItemHint {
  itemId: string;
  message: boolean;
}

export interface DiaryItem {
  note: string;
  creationDate: string;
  messageDate: string;
  itemId: ChecklistItem['id'];
}
