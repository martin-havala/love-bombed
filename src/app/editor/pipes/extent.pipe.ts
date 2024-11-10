import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'extent', standalone: true })
export class ExtentPipe implements PipeTransform {
  transform(value?: number | number[]): string {
    if (!value) {
      return '';
    }
    if (typeof value === 'number') {
      return value === 1
        ? `${value} distinct value`
        : `${value} distinct values`;
    }
    // eslint-disable-next-line no-irregular-whitespace
    return `${value[0]} - ${value[1]}`;
  }
}
