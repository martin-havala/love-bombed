export interface ChecklistItem {
  id: string;
  title: string;
  hint?: string;
  contemplation?: string;
  weight: number;
  /** Weight plus one for each diary entry, up to twice the weight. */
  points: number;
  checked: boolean;
}

export type PartOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface DiaryItem {
  note: string;
  creationDate: string;
  /** Local `yyyy-MM-dd`. */
  messageDate: string;
  partOfDay?: PartOfDay;
  itemId: ChecklistItem['id'];
}
