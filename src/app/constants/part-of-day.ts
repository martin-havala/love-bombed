import { PartOfDay } from '../models/model';

/** In the order of the day. */
export function getPartsOfDay(): { id: PartOfDay; label: string }[] {
  return [
    { id: 'morning', label: $localize`Morning` },
    { id: 'afternoon', label: $localize`Afternoon` },
    { id: 'evening', label: $localize`Evening` },
    { id: 'night', label: $localize`Night` },
  ];
}
