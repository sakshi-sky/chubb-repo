import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Temperature } from './temperature';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Temperature Component', () => {

  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  // text shown on the screen, for example "25°C"
  const shownTemperature = () =>
    fixture.nativeElement.querySelector('#temperature').textContent.trim();

  beforeEach(() => { // Arrange

    TestBed.configureTestingModule({
      imports: [Temperature]
    });

    fixture = TestBed.createComponent(Temperature);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create the component', () => {

    expect(component).toBeTruthy();

  });

  it('should start at 24', () => {

    expect(component.temperature()).toBe(24);

  });

  it('should increase to 25', () => {

    component.increase(); // Act

    expect(component.temperature()).toBe(25); // Assert

  });

  it('should decrease to 23', () => {

    component.decrease();

    expect(component.temperature()).toBe(23);

  });

  it('should go back to 24 after increasing twice and resetting', () => {

    component.increase();
    component.increase();
    component.reset();

    expect(component.temperature()).toBe(24);

  });

  it('should stay at 30 when increased at 30', () => {

    component.temperature.set(30);

    component.increase();

    expect(component.temperature()).toBe(30);

  });

  it('should stay at 16 when decreased at 16', () => {

    component.temperature.set(16);

    component.decrease();

    expect(component.temperature()).toBe(16);

  });

  it('should display 25°C when Increase is clicked', () => {

    fixture.nativeElement.querySelector('#increase').click();

    fixture.detectChanges();

    expect(shownTemperature()).toBe('25°C');

  });

  it('should display 23°C when Decrease is clicked', () => {

    fixture.nativeElement.querySelector('#decrease').click();

    fixture.detectChanges();

    expect(shownTemperature()).toBe('23°C');

  });

  it('should display 24°C when Reset is clicked after increasing', () => {

    fixture.nativeElement.querySelector('#increase').click();
    fixture.nativeElement.querySelector('#increase').click();

    fixture.detectChanges();

    fixture.nativeElement.querySelector('#reset').click();

    fixture.detectChanges();

    expect(shownTemperature()).toBe('24°C');

  });

});
