import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-diary-item',
  standalone: true,
  imports: [],
  templateUrl: './diary-item.component.html',
  styleUrl: './diary-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DiaryItemComponent {

}
