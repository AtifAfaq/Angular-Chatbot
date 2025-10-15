    // src/app/app.component.ts
    import { Component } from '@angular/core';
    import { OpenRouterApiService } from './services/openrouter.service';
    import { ChatbotComponent } from './components/chatbot/chatbot.component';

    @Component({
      selector: 'app-root',
      templateUrl: './app.component.html',
      styleUrls: ['./app.component.css'],
      standalone: true,
      imports: [ChatbotComponent]
    })
    export class AppComponent {
      constructor(private openrouterService: OpenRouterApiService) {}

      sendMessage() {
        const messages = [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: 'Tell me about Open Router.' }
        ];

        this.openrouterService.chatCompletion(messages).subscribe(
          response => {
            console.log('Open Router API Response:', response);
            // Process the response, e.g., display the generated text
          },
          error => {
            console.error('Open Router API Error:', error);
          }
        );
      }
    }