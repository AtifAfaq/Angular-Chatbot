    // src/app/open-api.service.ts
    import { Injectable } from '@angular/core';
    import { HttpClient, HttpHeaders } from '@angular/common/http';
    import { Observable } from 'rxjs';
    import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpenRouterApiService {
 private apiUrl = "https://openrouter.ai/api/v1/chat/completions";
  private apiKey = environment.openRouterApiKey;

  constructor(private http: HttpClient) { }

  sendMessage(message:any){
    return this.chatCompletion(message)
  }

      chatCompletion(messages: any[]): Observable<any> {
        const headers = new HttpHeaders({
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          "HTTP-Referer": "https://your-site.com",
          "X-Title": "AI Chat",
        });

        const body = {
          model: 'gpt-3.5-turbo', // or 'openRouter-reasoner' for R1
          messages: messages,
        };

        return this.http.post(this.apiUrl, body, { headers });
      }
    }