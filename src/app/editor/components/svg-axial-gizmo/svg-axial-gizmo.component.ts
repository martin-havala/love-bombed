import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  Input,
  OnChanges,
  Output,
  ViewChild,
} from '@angular/core';
import { AxialGizmo, Gizmo, OriginGizmo } from '../../models/Gizmo';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[app-svg-axial-gizmo]',
  templateUrl: './svg-axial-gizmo.component.html',
  styleUrl: './svg-axial-gizmo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvgAxialGizmoComponent implements OnChanges {
  @Input({ required: true }) node!: AxialGizmo;
  @Output() nodeChange = new EventEmitter<Gizmo | OriginGizmo>();

  @Input() index = 0;
  @Input() parentAngle = 0;
  @Input() parentChildrenCount = 0;
  @Input({ required: true }) zoom = 1;

  cdr = inject(ChangeDetectorRef);

  @ViewChild('circleElement') circleElement!: ElementRef<SVGElement>;

  rotating = false;
  scaling = false;
  originalPosition = { x: 0, y: 0 };

  gizmoSize = 10;
  gizmoAttrD = '';
  gizmoArrowD = '';
  gizmoRadius = 10;
  childrenCountOffset = 0;
  tempAngle = 0;
  newParentAngle = 0;
  gizmoTransformRotation = '';

  ngOnChanges() {
    this.childrenCountOffset = (this.node?.children?.length || 0) * 4;
    this.gizmoRadius = 1 + (this.index || 0) * 4;
    this.tempAngle = this.node.params.angle;
    this.updateLength();
    this.updateAngles();
  }

  updateLength(l: number = this.node.params.size) {
    this.node.params.size = l;
    this.gizmoSize = Math.max(l / 3, 40) - this.childrenCountOffset;
    this.gizmoAttrD = `M 0,0 L ${this.gizmoSize - 20},0`;
    this.gizmoArrowD = `M ${this.gizmoSize - 16},-6 l 0,12 12,-6 -12,-6`;
  }

  updateAngles(angle: number = this.tempAngle) {
    this.tempAngle = angle;
    this.node.params.angle = this.tempAngle;
    this.newParentAngle =
      this.node.params.angle +
      (this.node.params?.absolute ? 0 : this.parentAngle);
    this.gizmoTransformRotation = `rotate(${-(
      angle - (this.node.params.absolute ? this.parentAngle : 0)
    )})`;
  }

  toggleAbsoluteAngle() {
    this.node.params.absolute = !this.node.params.absolute;
    this.updateAngles();
  }

  @HostListener('document:mouseup', ['$event'])
  onMouseUp() {
    if (this.scaling || this.rotating) {
      this.nodeChange.emit(this.node as Gizmo);
    }
    this.scaling = false;
    this.rotating = false;
  }

  scalingMouseDown() {
    this.scaling = true;
    const circleRect = this.circleElement.nativeElement.getBoundingClientRect();
    this.originalPosition = {
      x: circleRect.x + circleRect.width / 2,
      y: circleRect.y + circleRect.height / 2,
    };
  }

  rotateMouseDown() {
    this.rotating = true;
    const circleRect = this.circleElement.nativeElement.getBoundingClientRect();

    this.originalPosition = {
      x: circleRect.x + circleRect.width / 2,
      y: circleRect.y + circleRect.height / 2,
    };
  }

  @HostListener('document:mousemove', ['$event'])
  moveMouseMove($event: MouseEvent) {
    const nodeValue = this.node!;
    if (this.scaling) {
      this.updateLength(
        Math.round(
          Math.sqrt(
            0 +
              ($event.pageX - this.originalPosition.x) ** 2 +
              ($event.pageY - this.originalPosition.y) ** 2
          ) / this.zoom
        )
      );
    }

    if (this.rotating) {
      let tempAngle = Math.round(
        -Math.atan2(
          $event.clientY - this.originalPosition.y,
          $event.clientX - this.originalPosition.x
        ) *
          (180 / Math.PI) -
          (nodeValue.params.absolute ? 0 : this.parentAngle)
      );

      if ($event.shiftKey) {
        if ($event.metaKey) {
          tempAngle = Math.round(tempAngle / 30) * 30;
        } else {
          tempAngle = Math.round(tempAngle / 45) * 45;
        }
      }

      this.updateAngles(tempAngle);
    }
  }

  updateChildNode(index: number, node: Gizmo | OriginGizmo) {
    if (this.node.children?.[index]) {
      this.node.children[index] = node as Gizmo;
    }
    this.nodeChange.emit(this.node as Gizmo | OriginGizmo);
  }
}
