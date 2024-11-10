import { computed, inject, Injectable } from '@angular/core';
import {
  DSVParsedArray,
  ScaleBand,
  scaleBand,
  ScaleContinuousNumeric,
  scaleLinear,
} from 'd3';
import { Gizmo } from '../../models/Gizmo';
import { FileService } from '../file/file.service';
import { ModelService } from './../model/model.service';

@Injectable({
  providedIn: 'root',
})
export class AxesService {
  private fileService = inject(FileService);
  private modelService = inject(ModelService);

  axes$ = computed(() => {
    const files = this.fileService.files$();
    const columns = this.fileService.filesColumns$();
    const model = this.modelService.model$();
    const res: Record<
      string,
      ScaleContinuousNumeric<number, number> | ScaleBand<string>
    > = {};

    const axes = this.processGizmo(res, model, files, columns);
    console.log(axes);
    return axes;
  });

  private processGizmo(
    acc: Record<
      string,
      ScaleContinuousNumeric<number, number> | ScaleBand<string>
    >,
    g: Gizmo,
    files: Record<string, DSVParsedArray<object>>,
    columns: Record<
      string,
      {
        name: string;
        type: string;
        extent?: [number, number] | number;
      }[]
    >
  ) {
    g.children?.forEach((child) =>
      this.processGizmo(acc, child, files, columns)
    );

    if (!g.fileKey || !g.propertyKey) {
      return acc;
    }

    const extent = columns[g.fileKey]?.find(
      (c) => c.name === g.propertyKey
    )?.extent;

    if (extent == undefined) {
      return acc;
    }

    if (typeof extent === 'number') {
      const scale = scaleBand(
        files[g.fileKey]!.map(
          (c) => c[g.propertyKey as keyof object] as string
        ),
        [0, g.params.size]
      );
      acc[this.fileService.getColumnId(g)] = scale;
      return acc;
    }

    acc[this.fileService.getColumnId(g)] = scaleLinear(extent, [
      0,
      g.params.size,
    ]);

    return acc;
  }
}
