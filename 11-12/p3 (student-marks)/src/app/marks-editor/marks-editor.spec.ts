import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MarksEditor } from './marks-editor';

describe('MarksEditor', () => {
  let fixture: ComponentFixture<MarksEditor>;
  let component: MarksEditor;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarksEditor],
    }).compileComponents();

    fixture = TestBed.createComponent(MarksEditor);
    fixture.componentRef.setInput('marks', { mathematics: 75, science: 80, english: 85 });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit updated marks when + is used', () => {
    let emitted: unknown;
    component.marksChanged.subscribe((m) => (emitted = m));
    component.change('science', 5);
    expect(emitted).toEqual({ mathematics: 75, science: 85, english: 85 });
  });

  it('should emit the starting marks on reset', () => {
    let emitted: unknown;
    component.marksChanged.subscribe((m) => (emitted = m));
    component.resetMarks();
    expect(emitted).toEqual({ mathematics: 75, science: 80, english: 85 });
  });
});
