import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.backgroundColor]': 'isHovered() ? (appHighlight() || "yellow") : null'
  }
})
export class Highlight {
  appHighlight = input('yellow');
  isHovered = signal(false);
}
