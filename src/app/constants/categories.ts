import { Category } from '../models/model';

// Colours stay clear of the teal, amber and red used by the warning bar.
export function getCategories(): {
  id: Category;
  label: string;
  color: string;
}[] {
  return [
    { id: 'interest', label: $localize`Genuine interest`, color: '#f58ac2' },
    { id: 'authenticity', label: $localize`Authenticity`, color: '#6db3ff' },
    { id: 'honesty', label: $localize`Honesty`, color: '#8ed67f' },
    { id: 'respect', label: $localize`Respect`, color: '#e6d36a' },
  ];
}
