import { computed, Injectable, signal } from '@angular/core';
import {
  autoType,
  csvParse,
  extent as d3extent,
  scaleBand,
  scaleLinear,
} from 'd3';
import { DSVParsedArray } from 'd3-dsv'; // Import the DSVParsedArray type

@Injectable({
  providedIn: 'root',
})
export class FileService {
  files$ = signal<Record<string, DSVParsedArray<object>>>({});

  filesColumns$ = computed(() =>
    Object.entries(this.files$()).reduce(
      (acc, [fileName, data]) => {
        acc[fileName] = data.columns.map((column) => {
          const type = typeof data[0][column];
          let extent;
          if (type === 'number') {
            extent = d3extent<number>(data.map((d) => d[column])) as [
              number,
              number
            ];
            return {
              name: column,
              type,
              extent,
              scale: scaleLinear(),
            };
          } else {
            const domain = Array.from(
              new Set(data.map((d) => d[column])).values()
            );
            extent = domain.length;
            return {
              name: column,
              type,
              extent,
              scale: scaleBand(domain),
            };
          }
        });
        return acc;
      },
      {} as Record<
        string,
        {
          name: string;
          type: string;
          extent?: [number, number] | number;
        }[]
      >
    )
  );

  constructor() {
    ['data/salary_data.csv'].map((file) => {
      fetch(file)
        .then((response) => response.text())
        .then((data) => {
          this.files$.set({
            [file.slice(file.lastIndexOf('/') + 1)]: csvParse(data, autoType),
          });
        });
    });
  }

  async appendFile(file: File) {
    const fileContent = await file.text();
    this.files$.set({
      ...this.files$(),
      [file.name]: csvParse(fileContent, autoType),
    });
  }

  async removeFile(fileName: string) {
    const conf = confirm(`Are you sure you want to delete ${fileName}?`);
    if (!conf) {
      return;
    }
    const files = this.files$();
    delete files[fileName];
    this.files$.set(files);
  }

  getColumnId(data: { fileKey?: string; propertyKey?: string }) {
    if (!data.fileKey || !data.propertyKey) {
      throw new Error('fileKey and propertyKey are required');
    }
    return `${data.fileKey}:${data.propertyKey}`;
  }
}
