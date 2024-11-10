export type OriginGizmo = Gizmo & {
  x: number;
  y: number;
  isRoot: true;
  dataKey?: string;
};

export type GizmoType = 'axial' | 'radial' | 'grid';

export interface Gizmo<Params = object> {
  type: GizmoType;
  params: Params & { angle: number; size: number; absolute?: boolean };
  name?: string;
  fileKey?: string;
  propertyKey?: string;
  children?: Gizmo[];
}

export type AxialGizmo = Gizmo<{
  uniform?: boolean;
}>;

export type RadialGizmo = Gizmo;

export type GridGizmo = Gizmo<{
  rows?: number;
  cols?: number;
  rowsSpacing: number;
  colsSpacing: number;
}>;
