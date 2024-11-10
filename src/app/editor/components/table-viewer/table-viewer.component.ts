import { CdkTableModule } from '@angular/cdk/table';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, Input, ViewChild } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DSVParsedArray } from 'd3';
import { TableVirtualScrollModule } from 'ng-table-virtual-scroll';
import { ExtentPipe } from '../../pipes/extent.pipe';
import { FileService } from '../../services/file/file.service';

@Component({
  selector: 'app-table-viewer',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    TableVirtualScrollModule,
    MatIconModule,
    MatTooltipModule,
    MatPaginatorModule,
    CdkTableModule,
    ExtentPipe,
  ],
  templateUrl: './table-viewer.component.html',
  styleUrl: './table-viewer.component.scss',
})
export class TableViewerComponent {
  fileService = inject(FileService);
  sorting = { column: '', asc: true };

  @ViewChild(MatPaginator, { static: true }) paginator?: MatPaginator;

  @Input() fileName = inject(MAT_BOTTOM_SHEET_DATA, { optional: true })
    ?.fileName;

  data$ = computed(() => {
    const file =
      this.fileService.files$()[this.fileName] ??
      ([] as DSVParsedArray<object>[]);
    const columns =
      this.fileService.filesColumns$()[this.fileName] ??
      ([] as DSVParsedArray<object>[]);

    const dataSource = new MatTableDataSource(
      file ?? ([] as DSVParsedArray<object>[])
    );

    dataSource.paginator = this.paginator ?? null;

    return {
      columns,
      columnsNames: columns.map((column) => column.name),
      dataSource,
    };
  });

  sortData(column: string): void {
    const data = this.data$();
    if (this.sorting.column === column) {
      this.sorting.asc = !this.sorting.asc;
    } else {
      this.sorting = { column, asc: true };
    }
    data.dataSource.data = data.dataSource.data.sort(
      (a, b) =>
        ((a as Record<string, never>)[column] <
        (b as Record<string, never>)[column]
          ? -1
          : 1) * (this.sorting.asc ? 1 : -1)
    );
  }
}
