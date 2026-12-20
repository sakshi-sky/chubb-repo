import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
})
export class GradePipe implements PipeTransform {
  transform(marks: number): string {
    if (typeof marks !== 'number' || isNaN(marks) || marks < 0 || marks > 100) {
      return 'Invalid Score';
    }
    if (marks >= 90) return 'Excellent';
    if (marks >= 75) return 'Very Good';
    if (marks >= 60) return 'Good';
    if (marks >= 40) return 'Average';
    return 'Poor';
  }
}
