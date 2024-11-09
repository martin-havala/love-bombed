import { CommonModule } from '@angular/common';
import {
  NgModule,
  provideExperimentalZonelessChangeDetection,
} from '@angular/core';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { RouterModule } from '@angular/router';
import { AxialNodeEditorComponent } from './components/axial-node-editor/axial-node-editor.component';
import { EditorComponent } from './components/editor/editor.component';
import { FileUploaderComponent } from './components/file-uploader/file-uploader.component';
import { NodeEditorComponent } from './components/node-editor/node-editor.component';
import { RadialNodeEditorComponent } from './components/radial-node-editor/radial-node-editor.component';
import { SvgAxialGizmoComponent } from './components/svg-axial-gizmo/svg-axial-gizmo.component';
import { SvgGizmoComponent } from './components/svg-gizmo/svg-gizmo.component';
import { SvgRadialGizmoComponent } from './components/svg-radial-gizmo/svg-radial-gizmo.component';
import { SvgRendererComponent } from './components/svg-renderer/svg-renderer.component';
import { TableViewerComponent } from './components/table-viewer/table-viewer.component';
import { ExtentPipe } from './pipes/extent.pipe';

@NgModule({
  bootstrap: [EditorComponent],
  declarations: [
    EditorComponent,
    SvgGizmoComponent,
    SvgAxialGizmoComponent,
    SvgRendererComponent,
    SvgRadialGizmoComponent,
  ],
  imports: [
    CommonModule,
    FileUploaderComponent,
    TableViewerComponent,
    MatBottomSheetModule,
    RouterModule.forChild([
      {
        path: '',
        component: EditorComponent,
      },
    ]),
    AxialNodeEditorComponent,
    RadialNodeEditorComponent,
    NodeEditorComponent,
  ],
  providers: [
    ExtentPipe,
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { appearance: 'outline', floatLabel: 'always' },
    },
  ],
})
export class EditorModule {}
