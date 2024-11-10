import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  model,
  OnDestroy,
  signal,
  ViewChild,
} from '@angular/core';
import { Gizmo, OriginGizmo } from '../../models/Gizmo';
import { AxesService } from '../../services/axes/axes.service';

@Component({
  selector: 'app-svg-renderer',
  templateUrl: './svg-renderer.component.html',
  styleUrl: './svg-renderer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvgRendererComponent implements AfterViewInit, OnDestroy {
  size = { width: 1200, height: 600 };

  axes$ = inject(AxesService).axes$;
  node = model<Gizmo | OriginGizmo>();
  zoom = signal<number>(1);

  @ViewChild('svg', { static: true }) svg!: ElementRef<SVGElement>;

  resize = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      const zoom = Math.min(
        entry.contentRect.width / this.size.width,
        entry.contentRect.height / this.size.height
      );
      this.zoom.set(zoom);
    });
  });

  ngAfterViewInit(): void {
    this.resize.observe(this.svg.nativeElement);
  }

  ngOnDestroy(): void {
    this.resize.disconnect();
  }

  updateNode(node: Gizmo | OriginGizmo): void {
    this.node.set({ ...node });
  }
}
