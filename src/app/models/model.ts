export interface ChecklistItem {
  id: string;
  title: string;
  hint?: string;
  contemplation?: string;
  weight: number;
  /** Weight plus one for each diary entry. */
  points: number;
  checked: boolean;
}

export interface DiaryItem {
  note: string;
  creationDate: string;
  /** Local `yyyy-MM-dd`, with `THH:mm` when the time is known. */
  messageDate: string;
  itemId: ChecklistItem['id'];
}
