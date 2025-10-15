import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OpenRouterApiService } from '../../services/openrouter.service';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  
  messages: ChatMessage[] = [];
  currentMessage: string = '';
  isLoading: boolean = false;
  error: string = '';

  constructor(private openrouterService: OpenRouterApiService) {}

  ngOnInit() {
    // Add initial system message
    this.messages.push({
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant powered by AI. How can I help you today?'
    });
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  sendMessage() {
    if (!this.currentMessage.trim() || this.isLoading) {
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      role: 'user',
      content: this.currentMessage.trim()
    };
    this.messages.push(userMessage);

    // Clear input and set loading state
    const messageToSend = this.currentMessage;
    this.currentMessage = '';
    this.isLoading = true;
    this.error = '';

    // Send to Open Router API
    this.openrouterService.sendMessage(this.messages).subscribe({
      next: (response:any) => {
        this.isLoading = false;
        if (response.choices && response.choices.length > 0) {
          this.messages.push(response.choices[0].message);
        }
      },
      error: (error:any) => {
        this.isLoading = false;
        console.error('Error calling OpenRouter API:', error);
        this.error = 'Sorry, I encountered an error. Please check your API key and try again.';
        
        // Add error message to chat
        this.messages.push({
          role: 'assistant',
          content: this.error
        });
      }
    });
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  clearChat() {
    this.messages = [{
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant powered by Open Router. How can I help you today?'
    }];
    this.error = '';
  }

  private scrollToBottom(): void {
    try {
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    } catch(err) {}
  }
}
