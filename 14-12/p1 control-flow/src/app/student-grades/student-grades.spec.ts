import { TestBed } from '@angular/core/testing';
import { StudentGrades } from './student-grades';

describe('StudentGrades', () => {
  it('shows the right grade for every student', async () => {
    const fixture = TestBed.createComponent(StudentGrades);
    await fixture.whenStable();
    const rows = Array.from(fixture.nativeElement.querySelectorAll('tbody')[0].querySelectorAll('tr')) as HTMLElement[];
    const grades = rows.map(r => (r.querySelectorAll('td')[2].textContent || '').trim());
    expect(grades).toEqual(['A', 'B', 'C', 'Fail', 'A+']);
  });
});
