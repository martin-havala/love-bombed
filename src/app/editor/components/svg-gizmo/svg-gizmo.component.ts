import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostListener,
  inject,
  Input,
  model,
  Output,
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import {
  AxialGizmo,
  Gizmo,
  OriginGizmo,
  RadialGizmo,
} from '../../models/Gizmo';
import { ModelService } from '../../services/model/model.service';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[app-svg-gizmo]',
  templateUrl: './svg-gizmo.component.html',
  styleUrl: './svg-gizmo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvgGizmoComponent {
  model$ = toObservable(inject(ModelService).model);
  cdr = inject(ChangeDetectorRef);
  @Input() node!: Gizmo | OriginGizmo;
  @Output() nodeChange = new EventEmitter<Gizmo | OriginGizmo>();

  @Input() zoom = 1;
  @Input() parentAngle = 1;
  @Input() parentChildrenCount = 0;
  index = model<number>();

  get nodeAsOrigin() {
    return this.node as OriginGizmo;
  }

  get nodeAsAxial() {
    return this.node as AxialGizmo;
  }
  get nodeAsRadial() {
    return this.node as RadialGizmo;
  }

  moving = false;
  shiftedPosition = { x: 0, y: 0 };
  originalPosition = { x: 0, y: 0 };

  moveMouseDown($event: MouseEvent) {
    if ((this.node as OriginGizmo).isRoot) {
      this.moving = true;
      this.shiftedPosition = { x: 0, y: 0 };
      this.originalPosition = { x: $event.screenX, y: $event.screenY };
    }
  }

  @HostListener('document:mousemove', ['$event'])
  moveMouseMove($event: MouseEvent) {
    if ((this.node as OriginGizmo)?.isRoot && this.moving) {
      this.shiftedPosition = {
        x: ($event.screenX - this.originalPosition.x) / this.zoom,
        y: ($event.screenY - this.originalPosition.y) / this.zoom,
      };
    }
  }

  @HostListener('document:mouseup', ['$event'])
  moveMouseUp() {
    const origNode = this.node as OriginGizmo;
    if (origNode.isRoot && this.moving) {
      origNode.x = (origNode.x || 0) + this.shiftedPosition.x;
      origNode.y = (origNode.y || 0) + this.shiftedPosition.y;
      this.shiftedPosition = { x: 0, y: 0 };
      this.moving = false;
    }
    this.nodeChange.emit(this.node);
  }
}
