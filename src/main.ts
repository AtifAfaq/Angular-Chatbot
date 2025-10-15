import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { OpenRouterApiService } from './app/services/openrouter.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    OpenRouterApiService
  ]
}).catch(err => console.error(err));
