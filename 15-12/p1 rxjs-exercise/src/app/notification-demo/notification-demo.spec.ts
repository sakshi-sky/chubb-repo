import { TestBed } from '@angular/core/testing';
import { NotificationDemo } from './notification-demo';

describe('NotificationDemo', () => {
  it('only subscribed users get each notification', async () => {
    const fixture = TestBed.createComponent(NotificationDemo);
    await fixture.whenStable();
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const click = (text: string) =>
      (Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[])
        .find(b => b.textContent!.trim() === text)!.click();

    click('Send Notification');              // nobody yet
    click('Subscribe User 1');
    click('Send Notification');              // user 1
    click('Subscribe User 2');
    click('Send Notification');              // both
    click('Unsubscribe User 1');
    click('Send Notification');              // user 2 only

    expect(spy.mock.calls.map(c => c.join(' '))).toEqual([
      'User 1: New order received',
      'User 1: New order received',
      'User 2: New order received',
      'User 2: New order received'
    ]);
    spy.mockRestore();
  });
});
