import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appFontSize]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.fontSize]': 'isHovered() ? appFontSize() : null'
  }
})
export class FontSize {
  appFontSize = input('24px');
  isHovered = signal(false);
}
