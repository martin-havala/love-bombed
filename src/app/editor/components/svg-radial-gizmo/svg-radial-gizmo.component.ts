import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  ViewChild,
} from '@angular/core';
import { Gizmo, OriginGizmo, RadialGizmo } from '../../models/Gizmo';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[app-svg-radial-gizmo]',
  templateUrl: './svg-radial-gizmo.component.html',
  styleUrl: './svg-radial-gizmo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvgRadialGizmoComponent implements OnChanges {
  @Input({ required: true }) node!: RadialGizmo;
  @Output() nodeChange = new EventEmitter();

  @Input() index = 0;
  @Input() parentAngle = 0;
  @Input() parentChildrenCount = 0;
  @Input({ required: true }) zoom = 1;

  @ViewChild('circleElement') circleElement!: ElementRef<SVGElement>;

  rotating = false;
  scaling = false;
  originalPosition = { x: 0, y: 0 };

  gizmoSize = 10;
  gizmoAttrD = '';
  gizmoArrowD = '';
  gizmoRadius = 20;
  childrenCountOffset = 0;
  tempAngle = 0;
  newParentAngle = 0;
  gizmoTransformRotation = '';

  ngOnChanges() {
    this.childrenCountOffset = (this.node?.children?.length || 0) * 4;
    this.gizmoRadius = 1 + (this.index || 0) * 4;

    this.updateRadius(this.node.params.size);
    this.updateAngles(this.node.params.angle);
  }

  updateRadius(r: number) {
    this.node.params.size = r;
    this.gizmoSize =
      Math.max(this.node?.params?.size || 0, 20) - this.childrenCountOffset;
    this.gizmoAttrD = `M 0,0 L ${this.gizmoSize - 20},0`;
    this.gizmoArrowD = `M ${this.gizmoSize - 16},-6 l 0,12 12,-6 -12,-6`;
  }

  updateAngles(angle: number = this.tempAngle) {
    this.tempAngle = angle;
    this.newParentAngle =
      this.node.params.angle +
      (this.node.params?.absolute ? 0 : this.parentAngle);
    this.gizmoTransformRotation = `rotate(${-(
      angle - (this.node.params.absolute ? this.parentAngle : 0)
    )})`;
    this.node.params.angle = this.tempAngle;
  }

  toggleAbsoluteAngle() {
    this.node.params.absolute = !this.node.params.absolute;
    this.updateAngles();
  }

  @HostListener('document:mouseup', ['$event'])
  onMouseUp() {
    if (this.scaling || this.rotating) {
      this.nodeChange.emit(this.node);
    }
    this.scaling = false;
    this.rotating = false;
  }

  onMouseDown() {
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
    if (this.scaling) {
      this.updateRadius(
        Math.round(
          Math.sqrt(
            0 +
              ($event.clientX - this.originalPosition.x) ** 2 +
              ($event.clientY - this.originalPosition.y) ** 2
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
          (this.node.params.absolute ? 0 : this.parentAngle)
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
