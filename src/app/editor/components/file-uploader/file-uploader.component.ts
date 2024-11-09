import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { FileService } from '../../services/file/file.service';
import { TableViewerComponent } from '../table-viewer/table-viewer.component';

@Component({
  selector: 'app-file-uploader',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    TableViewerComponent,
  ],
  templateUrl: './file-uploader.component.html',
  styleUrl: './file-uploader.component.scss',
})
export class FileUploaderComponent {
  fileService = inject(FileService);
  matBottomSheet = inject(MatBottomSheet);
  @ViewChild('fileInput', { static: true })
  fileInput!: ElementRef<HTMLInputElement>;

  onClickFileInputButton(): void {
    this.fileInput.nativeElement.click();
  }

  onChangeFileInput(): void {
    const file = this.fileInput.nativeElement.files?.[0];
    if (file) {
      this.fileService.appendFile(file);
    }
  }

  previewFile(fileName: string): void {
    this.matBottomSheet.open(TableViewerComponent, { data: { fileName } });
  }
}
