import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EpisodesService } from '../../core/services/episodes';
import { LocationResponse } from '../../core/models/episode.model';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './locations.html',
  styleUrls: ['./locations.css']
})
export class LocationsComponent {
  private service = inject(EpisodesService);

  locations = signal<LocationResponse | null>(null);
  page = signal(1);

  ngOnInit() {
    this.loadLocations();
  }

  loadLocations() {
    this.service.getLocations(this.page()).subscribe(res => this.locations.set(res));
  }

  next() {
    if (this.locations()?.info.next) {
      this.page.update(v => v + 1);
      this.loadLocations();
    }
  }

  prev() {
    if (this.locations()?.info.prev) {
      this.page.update(v => v - 1);
      this.loadLocations();
    }
  }
}
