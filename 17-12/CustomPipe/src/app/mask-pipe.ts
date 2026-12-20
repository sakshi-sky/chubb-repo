import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask'
})
export class MaskPipe implements PipeTransform {

  transform(value: string, visibleDigits: number = 4): string {

    if (value.length <= visibleDigits) {
      return value;
    }

    let masked = '*'.repeat(value.length - visibleDigits);

    let visible = value.slice(-visibleDigits);

    return masked + visible;

  }

}