export type Category = 'interest' | 'authenticity' | 'honesty' | 'respect';

export interface ChecklistItem {
  id: string;
  category: Category;
  title: string;
  /** What such a chat can sound like: their message, your reply, their message… */
  example: string[];
  hint?: string;
  contemplation?: string;
  weight: number;
  /** Weight plus one for each diary entry. */
  points: number;
  checked: boolean;
}

/** How the list is shown. */
export interface ViewSettings {
  byCategory: boolean;
  tickedFirst: boolean;
  showExamples: boolean;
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
