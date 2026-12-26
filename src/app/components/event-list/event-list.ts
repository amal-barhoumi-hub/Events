import { Component, computed, signal } from '@angular/core';
import { Event } from '../../models/event.model';
import { EVENTS } from '../../data/events.data';
import { EventCardComponent } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCardComponent],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventListComponent {
  // All events
  readonly allEvents: Event[] = EVENTS;

  // Categories derived from data
  readonly categories: string[] = ['Tous', ...Array.from(new Set(EVENTS.map(e => e.category)))];

  // Signals
  readonly selectedCategory = signal<string>('Tous');
  readonly favoriteIds = signal<Set<number>>(new Set());

  // Computed: filtered list
  readonly filteredEvents = computed<Event[]>(() => {
    const cat = this.selectedCategory();
    return cat === 'Tous' ? this.allEvents : this.allEvents.filter(e => e.category === cat);
  });

  // Computed: favorite count
  readonly favoriteCount = computed<number>(() => this.favoriteIds().size);

  selectCategory(cat: string): void {
    this.selectedCategory.set(cat);
  }

  // Returns a computed signal for each card — keeps template reactive
  isFavoriteSignal(id: number) {
    return computed(() => this.favoriteIds().has(id));
  }

  isFavorite(id: number): boolean {
    return this.favoriteIds().has(id);
  }

  onToggleFavorite(id: number): void {
    this.favoriteIds.update(set => {
      const next = new Set(set);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
}
