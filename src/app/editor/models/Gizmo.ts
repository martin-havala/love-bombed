export type OriginGizmo = Gizmo<any, any, any> & {
  x: number;
  y: number;
  isRoot: true;
  dataKey?: string;
};

export type GizmoType = 'axial' | 'radial' | 'grid';

export type Gizmo<Type = GizmoType, Params = object, ItemParams = object> = {
  params: Params & { angle: number; size: number; absolute?: boolean };
  itemParams: ItemParams & {
    value?: string | (() => string);
  };
  name?: string;
  fileKey?: string;
  propertyKey?: string;
  children?: Gizmo<GizmoType>[];
  type: Type;
};

export type AxialGizmo = Gizmo<
  'axial',
  {
    uniform?: boolean;
  }
>;

export type RadialGizmo = Gizmo<'radial', {}, {}>;

export type GridGizmo = Gizmo<
  'grid',
  {
    rows?: number;
    cols?: number;
    rowsSpacing: number;
    colsSpacing: number;
  }
>;
