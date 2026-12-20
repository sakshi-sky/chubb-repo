import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'size',
  standalone : true
})
export class SizePipe implements PipeTransform {
  transform(bytes : number): string {
    if(!Number.isFinite(bytes) || bytes < 0){
      return 'Invalid Size';
    }
    if (bytes < 1024){
      return bytes + ' B';
    }
    const units = ['KB', 'MB', 'GB', 'TB'];
    let size = bytes;
    let index = -1;

    do {
      size = size / 1024;
      index++;
    } while (size >= 1024 && index < units.length - 1);
    return size.toFixed(2) + ' ' + units[index];
  }
}


