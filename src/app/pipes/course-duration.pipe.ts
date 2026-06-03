import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'courseDuration',
})
export class CourseDurationPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
