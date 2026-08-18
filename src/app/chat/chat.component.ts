// src/app/components/chat/chat.component.ts
import {
  Component,
  OnInit,
  OnDestroy,
  inject,
  ViewChild,
  ElementRef,
  AfterViewChecked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AssessmentService } from '../services/assessment.service';

interface ChatMessage {
  role: 'ai' | 'user';
  text: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
})
export class ChatComponent implements OnInit, AfterViewChecked, OnDestroy {

  @ViewChild('messagesEl') messagesEl!: ElementRef<HTMLDivElement>;

  svc = inject(AssessmentService);

  history: ChatMessage[] = [];
  textAnswer = '';

  private subs = new Subscription();
  private shouldScroll = false;

  ngOnInit(): void {
    // Adiciona a primeira pergunta ao histórico
    this.pushAI(this.svc.currentQuestion.question);

    // Escuta mudanças de índice → adiciona próxima pergunta ao histórico
    const idxSub = this.svc.currentIndex$.subscribe(idx => {
      if (idx > 0) {
        this.pushAI(this.svc.questions[idx].question);
      }
    });
    this.subs.add(idxSub);
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  // ── Helpers ────────────────────────────────────────────────────────────
  private pushAI(text: string): void {
    this.history.push({ role: 'ai', text });
    this.shouldScroll = true;
  }

  private pushUser(text: string): void {
    this.history.push({ role: 'user', text });
    this.shouldScroll = true;
  }

  private scrollToBottom(): void {
    try {
      this.messagesEl.nativeElement.scrollTop =
        this.messagesEl.nativeElement.scrollHeight;
    } catch {}
  }

  // ── Ações ──────────────────────────────────────────────────────────────
  async choose(option: string): Promise<void> {
    this.pushUser(option);
    await this.svc.submitAnswer(option);
  }

  async submitText(): Promise<void> {
    const val = this.textAnswer.trim();
    if (!val) return;
    this.pushUser(val);
    this.textAnswer = '';
    await this.svc.submitAnswer(val);
  }
}
