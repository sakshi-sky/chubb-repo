import {
  Component, Input, OnChanges, SimpleChanges, OnInit, DoCheck,
  AfterContentInit, AfterContentChecked, AfterViewInit,
  AfterViewChecked, OnDestroy
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css'
})
export class Lifecycle implements OnChanges, OnInit, DoCheck,
  AfterContentInit, AfterContentChecked, AfterViewInit,
  AfterViewChecked, OnDestroy {

  @Input() message = '';

  constructor() { console.log('1. constructor'); }

  ngOnChanges(changes: SimpleChanges) { console.log('2. ngOnChanges', changes); }

  ngOnInit() { console.log('3. ngOnInit'); }

  ngDoCheck() { console.log('4. ngDoCheck'); }

  ngAfterContentInit() { console.log('   ngAfterContentInit'); }

  ngAfterContentChecked() { console.log('   ngAfterContentChecked'); }

  ngAfterViewInit() { console.log('   ngAfterViewInit'); }

  ngAfterViewChecked() { console.log('   ngAfterViewChecked'); }

  ngOnDestroy() { console.log('5. ngOnDestroy'); }

}
