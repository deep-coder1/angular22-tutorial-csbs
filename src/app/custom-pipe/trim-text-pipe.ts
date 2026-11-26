import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'trimText',
})
export class TrimTextPipe implements PipeTransform {
  transform(value: string, ...args: number[]): string {
    // console.log("arguments", args);
    // return value.trim().substring(0, 20) + '...';
    // return value.substring(0,10);
    if (args.length > 0) {
      return value.substring(0, args[0]) + '...';
    } else {
      return value.trim().substring(0, 20) + '...';
    }
  }
}
