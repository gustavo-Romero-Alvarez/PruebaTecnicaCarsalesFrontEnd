import { Component, inject, signal, effect } from '@angular/core';
import { EpisodesService } from '../../core/services/episodes';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-episodes-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './episodes.html',
    styleUrl: './episodes.css'
})
export class EpisodesPage {

  private service = inject(EpisodesService);

  episodes = signal<any[]>([]);
  currentPage = signal(1);
  totalPages = signal(1);

  constructor() {
    effect(() => {
      this.loadEpisodes(this.currentPage());
    });
  }

  loadEpisodes(page: number) {
    this.service.getEpisodes(page).subscribe({
      next: (res) => {
        this.episodes.set(res.results);
        this.totalPages.set(res.info.pages);
      },
      error: (e) => console.error('Error cargando episodios', e)
    });
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
    }
  }
}
