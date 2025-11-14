import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations'; 
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  providers: [
    ...appConfig.providers, // mantiene lo que definiste en app.config
    provideHttpClient(),    // habilita HttpClient globalmente
  ],
}).catch((err) => console.error(err));
