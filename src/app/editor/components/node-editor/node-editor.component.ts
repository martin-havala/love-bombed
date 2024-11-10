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
  imports: [AxialNodeEditorComponent, RadialNodeEditorComponent],
  templateUrl: './node-editor.component.html',
  styleUrl: './node-editor.component.scss',

  encapsulation: ViewEncapsulation.None,
})
export class NodeEditorComponent {
  node = model<OriginGizmo | Gizmo>();
  @Input() set nodeValue(value: Gizmo | undefined) {
    this.node.set(value);
  }
  @Output() nodeValueChange = new EventEmitter<OriginGizmo | Gizmo>();

  updateChild(child: Gizmo | OriginGizmo | undefined, index: number) {
    const nodeValue = this.node();
    this.node.set({
      ...nodeValue,
      children: nodeValue?.children?.map((c, i) => (i === index ? child : c)),
    } as Gizmo);
    this.nodeValueChange.emit(this.node());
  }

  updateNode(value: Gizmo | AxialGizmo | RadialGizmo) {
    this.node.set({ ...value } as Gizmo);
    this.nodeValueChange.emit(this.node());
  }

  trackByIndex(i: number) {
    return i;
  }
}
