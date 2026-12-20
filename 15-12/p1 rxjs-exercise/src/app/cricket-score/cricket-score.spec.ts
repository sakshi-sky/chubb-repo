import { TestBed } from '@angular/core/testing';
import { CricketScore } from './cricket-score';

describe('CricketScore', () => {
  function setup() {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const fixture = TestBed.createComponent(CricketScore);
    return fixture.componentInstance;
  }

  it('adds 1, 4 and 6 runs, and reset goes back to 0', () => {
    const c = setup();
    c.addRuns(1);
    c.addRuns(4);
    c.addRuns(6);
    expect(c.totalRuns()).toBe(11);
    c.resetScore();
    expect(c.totalRuns()).toBe(0);
  });

  it('the second subscriber immediately gets the current score', () => {
    const c = setup();
    c.subscribe1();
    expect(c.subscriber1()).toBe(0);
    c.addRuns(4);
    c.addRuns(6);
    expect(c.subscriber1()).toBe(10);
    expect(c.subscriber2()).toBeNull();
    c.subscribe2();
    expect(c.subscriber2()).toBe(10);
  });
});
