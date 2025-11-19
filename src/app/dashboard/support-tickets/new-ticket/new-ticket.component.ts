import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  output,
  ViewChild,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ButtonComponent } from '../../../shared/button/button.component';
import { ControlComponent } from '../../../shared/control/control.component';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css',
})
export class NewTicketComponent implements OnInit, AfterViewInit {
  ticketData = output<{ title: string; request: string }>();
  @ViewChild('form') private form?: ElementRef<HTMLFormElement>;
  // private form = viewChild.required<ElementRef<HTMLFormElement>>('form');

  enteredTitle = '';
  enteredRequest = '';

  ngOnInit() {
    console.log('ON INIT');
    console.log(this.form);
  }

  ngAfterViewInit() {
    console.log('AFTER VIEW INIT');
    console.log(this.form);
  }

  onSubmit() {
    this.ticketData.emit({
      title: this.enteredTitle,
      request: this.enteredRequest,
    });
    this.enteredTitle = '';
    this.enteredRequest = '';
  }
}
