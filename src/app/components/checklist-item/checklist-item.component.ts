import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ChecklistItem, DiaryItem } from '../../models/model';

@Component({
  selector: 'app-checklist-item',
  standalone: true,
  imports: [],
  templateUrl: './checklist-item.component.html',
  styleUrl: './checklist-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChecklistItemComponent {
  @Input({ required: true }) item!: ChecklistItem;
  @Input({ required: true }) showDiary = false;

  diaryItems: DiaryItem[] = [];
}
