import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { EpisodesService } from '../../core/services/episodes';
import { CharacterResponse } from '../../core/models/episode.model';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './characters.html',
  styleUrls: ['./characters.css']
})
export class CharactersComponent {
  private service = inject(EpisodesService);

  characters = signal<CharacterResponse | null>(null);
  page = signal(1);

  name = new FormControl('');
  status = new FormControl('');

  ngOnInit() {
    this.loadCharacters();
  }

  // 🚀 Cargar personajes con filtros
  loadCharacters() {
    this.service
      .getCharacters(
        this.page(),
        this.name.value ?? '',
        this.status.value ?? ''
      )
      .subscribe(res => this.characters.set(res));
  }

  // 🚀 Botón Buscar
  search() {
    this.page.set(1);
    this.loadCharacters();
  }

  next() {
    if (this.characters()?.info.next) {
      this.page.update(v => v + 1);
      this.loadCharacters();
    }
  }

  prev() {
    if (this.characters()?.info.prev) {
      this.page.update(v => v - 1);
      this.loadCharacters();
    }
  }
}
