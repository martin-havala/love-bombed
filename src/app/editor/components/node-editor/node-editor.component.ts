import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  model,
  Output,
  ViewEncapsulation,
} from '@angular/core';
import {
  AxialGizmo,
  Gizmo,
  OriginGizmo,
  RadialGizmo,
} from '../../models/Gizmo';
import { AxialNodeEditorComponent } from '../axial-node-editor/axial-node-editor.component';
import { RadialNodeEditorComponent } from '../radial-node-editor/radial-node-editor.component';

@Component({
  selector: 'app-node-editor',
  standalone: true,
  imports: [CommonModule, AxialNodeEditorComponent, RadialNodeEditorComponent],
  templateUrl: './node-editor.component.html',
  styleUrl: './node-editor.component.scss',

  encapsulation: ViewEncapsulation.None,
})
export class NodeEditorComponent {
  node = model<OriginGizmo | Gizmo<any>>();
  @Input() set nodeValue(value: Gizmo<any> | undefined) {
    this.node.set(value);
  }
  @Output() nodeValueChange = new EventEmitter<OriginGizmo | Gizmo<any>>();

  updateChild(
    child: Gizmo<any, {}, {}> | OriginGizmo | undefined,
    index: number
  ) {
    const nodeValue = this.node();
    this.node.set({
      ...nodeValue,
      children: nodeValue?.children?.map((c, i) => (i === index ? child : c)),
    } as Gizmo<any>);
    this.nodeValueChange.emit(this.node());
  }

  updateNode(value: Gizmo<any> | AxialGizmo | RadialGizmo) {
    this.node.set({ ...value } as Gizmo);
    this.nodeValueChange.emit(this.node());
  }

  trackByIndex(i: number) {
    return i;
  }
}
