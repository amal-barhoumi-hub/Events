import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCardComponent {
  event = input.required<Event>();
  isFavorite = input<boolean>(false);
  toggleFavorite = output<number>();

  onToggleFavorite(): void {
    this.toggleFavorite.emit(this.event().id);
  }
}
