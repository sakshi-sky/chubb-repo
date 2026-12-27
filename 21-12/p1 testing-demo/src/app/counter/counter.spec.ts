import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Counter } from './counter';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Counter Component', () => {

  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(() => {

    TestBed.configureTestingModule({
      imports: [Counter]
    });

    fixture = TestBed.createComponent(Counter);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create the component', () => {

    expect(component).toBeTruthy(); // is not null or undefined

  });

  it('should initially display zero', () => {

    expect(component.count()).toBe(0);

  });

  it('should increment the counter', () => {

    component.increment(); // Act

    expect(component.count()).toBe(1);

  });

  it('should decrement the counter', () => {

    component.decrement();

    expect(component.count()).toBe(-1);

  });

  it('should increment when the button is clicked', () => {

    let button = fixture.nativeElement.querySelector('#increment');

    button.click();

    fixture.detectChanges();

    let heading = fixture.nativeElement.querySelector('#count');

    expect(heading.textContent.trim()).toBe('1');

  });

});
