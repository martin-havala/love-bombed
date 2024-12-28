import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StorageService } from '../../services/storage.service';
import { ChecklistItemComponent } from '../checklist-item/checklist-item.component';

@Component({
  selector: 'app-checklist',
  standalone: true,
  templateUrl: './checklist.component.html',
  styleUrl: './checklist.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChecklistItemComponent],
  providers: [StorageService],
})
export class ChecklistComponent {
  items = inject(StorageService).checklistItems;
}
