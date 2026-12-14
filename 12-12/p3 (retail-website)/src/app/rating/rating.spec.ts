import { TestBed } from '@angular/core/testing';
import { Rating } from './rating';

describe('Rating', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Rating] }).compileComponents();
  });

  it('should fill the gold stars in proportion to the rating', async () => {
    const fixture = TestBed.createComponent(Rating);
    fixture.componentRef.setInput('value', 4);
    fixture.componentRef.setInput('reviews', 1200);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect((el.querySelector('.gold') as HTMLElement).style.width).toBe('80%');
    expect(el.textContent).toContain('(1,200)');
  });
});
