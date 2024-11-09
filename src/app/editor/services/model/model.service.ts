import { Injectable, signal } from '@angular/core';
import { Gizmo, OriginGizmo } from '../../models/Gizmo';

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  model = signal<OriginGizmo>({
    x: -500,
    y: 150,
    isRoot: true,
    type: 'axial',
    name: 'A',
    params: { size: 1000, angle: 0 },
    itemParams: { value: 'x' },
    dataKey: 'salary_data.csv',
    children: [
      {
        name: 'B',
        type: 'axial',
        params: { absolute: true, angle: 75, size: 500 },
        itemParams: { value: 'x', uniform: true },
        children: [
          {
            name: 'C',
            type: 'axial',
            params: { angle: 30, absolute: false, size: 100 },
            itemParams: {},
            children: [
              // {
              //   name: 'D',
              //   type: 'axial',
              //   params: { angle: 20, size: 50 },
              //   itemParams: { value: 'x', uniform: true },
              //   children: [
              //     {
              //       name: 'E',
              //       type: 'radial',
              //       params: { angle: 10, size: 25, anglesize: 360 },
              //       itemParams: {},
              //     },
              //   ],
              // },
            ],
          },
          {
            name: 'D',
            type: 'axial',
            params: { angle: -30, absolute: false, size: 100 },
            itemParams: {},
          },
        ],
      },
      {
        name: '1',
        type: 'radial',
        params: { angle: 15, size: 150, anglesize: 360 },
        itemParams: {},
        children: [
          {
            name: '2',
            type: 'radial',
            params: { angle: 0, size: 50, anglesize: 360 },
            itemParams: {},
          },
        ],
      },
    ],
  } as any);
}
