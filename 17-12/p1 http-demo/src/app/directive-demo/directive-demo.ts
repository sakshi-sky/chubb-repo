import { Component } from '@angular/core';
import { Highlight } from './highlight';
import { FontSize } from './font-size';

@Component({
  selector: 'app-directive-demo',
  imports: [Highlight, FontSize],
  templateUrl: './directive-demo.html',
})
export class DirectiveDemo {}
