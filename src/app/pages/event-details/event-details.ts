import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { EVENTS } from '../../data/events.data';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetailsComponent {
  // Receives route param via withComponentInputBinding()
  readonly id = input<string>('');

  readonly event = computed<Event | undefined>(() => {
    const numId = Number(this.id());
    return EVENTS.find(e => e.id === numId);
  });
}
