import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Notfound } from './notfound';

describe('Notfound', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Notfound],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(Notfound);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
