import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'extent', standalone: true })
export class ExtentPipe implements PipeTransform {
  transform(value?: number | number[], ...args: any[]): any {
    if (!value) {
      return '';
    }
    if (typeof value === 'number') {
      return value === 1
        ? `${value} distinct value`
        : `${value} distinct values`;
    }
    if (typeof value === 'object') {
      return `${value[0]} - ${value[1]}`;
    }
  }
}
