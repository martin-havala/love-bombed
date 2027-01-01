export type Category = 'interest' | 'authenticity' | 'honesty' | 'respect';

export interface ChecklistItem {
  id: string;
  category: Category;
  title: string;
  hint?: string;
  contemplation?: string;
  weight: number;
  /** Weight plus one for each diary entry. */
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
