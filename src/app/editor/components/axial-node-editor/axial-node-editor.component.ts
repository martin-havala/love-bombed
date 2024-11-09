import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { AxialGizmo } from '../../models/Gizmo';

@Component({
  selector: 'app-axial-node-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule, MatCheckboxModule],
  templateUrl: './axial-node-editor.component.html',
  styleUrl: './axial-node-editor.component.scss',
})
export class AxialNodeEditorComponent {
  @Input({ required: true }) node!: AxialGizmo;
  @Output() nodeChange = new EventEmitter<AxialGizmo>();
}
