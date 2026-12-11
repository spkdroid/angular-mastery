import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'expressionFormat', standalone: true, pure: true })
export class ExpressionFormat implements PipeTransform {
  transform(value: string): string {
    return value.replaceAll('*', '×').replaceAll('/', '÷');
  }
}
