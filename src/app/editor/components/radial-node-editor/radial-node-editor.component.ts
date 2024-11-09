import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { RadialGizmo } from '../../models/Gizmo';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FileService } from '../../services/file/file.service';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-radial-node-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatCheckboxModule,
    MatSelectModule,
  ],
  templateUrl: './radial-node-editor.component.html',
  styleUrl: './radial-node-editor.component.scss',
})
export class RadialNodeEditorComponent {
  fileColumns = inject(FileService).filesColumns$;
  @Input({ required: true }) node!: RadialGizmo;
  @Output() nodeChange = new EventEmitter<RadialGizmo>();
}
