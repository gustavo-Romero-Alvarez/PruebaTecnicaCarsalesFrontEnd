import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import {
  CharacterResponse,
  LocationResponse,
  EpisodeResponse
} from '../models/episode.model';

@Injectable({ providedIn: 'root' })
export class EpisodesService {
  private http = inject(HttpClient);

  // URL del backend .NET
  private baseUrl = 'https://localhost:7297/api/episodes';

  // ===========================
  // GET EPISODES
  // ===========================
  getEpisodes(page: number = 1): Observable<EpisodeResponse> {
    return this.http
      .get<EpisodeResponse>(`${this.baseUrl}?page=${page}`)
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // GET CHARACTERS
  // ===========================
  getCharacters(
    page: number = 1,
    name: string = '',
    status: string = ''
  ): Observable<CharacterResponse> {
    let params = new HttpParams().set('page', String(page));

    if (name) params = params.set('name', name);
    if (status) params = params.set('status', status);

    return this.http
      .get<CharacterResponse>(`${this.baseUrl}/characters`, {
        params
      })
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // GET LOCATIONS
  // ===========================
  getLocations(page: number = 1): Observable<LocationResponse> {
    const params = new HttpParams().set('page', String(page));

    return this.http
      .get<LocationResponse>(`${this.baseUrl}/locations`, {
        params
      })
      .pipe(catchError(this.handleError));
  }

  // ===========================
  // Manejo de errores
  // ===========================
  private handleError(error: any) {
    console.error('Error en servicio EpisodesService:', error);
    return throwError(() => error);
  }
}
