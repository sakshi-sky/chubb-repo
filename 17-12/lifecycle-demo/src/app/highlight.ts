import { Directive, signal, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.backgroundColor]': 'isHovered() ? appHighlight() : null'
  }
})
export class Highlight {

  appHighlight = input('yellow');

  isHovered = signal(false);

}