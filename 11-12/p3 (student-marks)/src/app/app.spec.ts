import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should compute total, percentage and result', () => {
    const app = TestBed.createComponent(App).componentInstance;
    expect(app.total()).toBe(240);
    expect(app.percentage()).toBe(80);
    expect(app.result()).toBe('PASS');
  });

  it('should update the result when the child emits new marks', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.onMarksChanged({ mathematics: 10, science: 10, english: 10 });
    expect(app.total()).toBe(30);
    expect(app.result()).toBe('FAIL');
  });
});
