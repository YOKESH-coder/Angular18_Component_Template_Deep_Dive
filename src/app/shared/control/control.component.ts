import {
  AfterContentInit,
  Component,
  contentChild,
  ElementRef,
  inject,
  input,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClick()',
  },
})
export class ControlComponent implements OnInit, AfterContentInit {
  // @ContentChild('contentInput') private content?: ElementRef<
  //   HTMLInputElement | HTMLTextAreaElement
  // >;

  private content =
    contentChild.required<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(
      'contentInput'
    );

  private elementRef = inject(ElementRef);

  label = input.required<string>();

  ngOnInit() {
    console.log('ON INIT');
    console.log(this.content());
  }

  ngAfterContentInit() {
    console.log('AFTER VIEW INIT');
    console.log(this.content());
  }

  onClick() {
    console.log('Clicked !!!');
    console.log(this.content());
  }
}
