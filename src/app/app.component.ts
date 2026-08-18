// src/app/app.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WelcomeComponent } from './welcome/welcome.component';
import { ChatComponent } from './chat/chat.component';
import { CompleteComponent } from './complete/complete.component';
import { AssessmentService } from './services/assessment.service';
import { Router, RouterOutlet } from '@angular/router';
type Screen = 'welcome' | 'chat' | 'complete';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {

  private svc = inject(AssessmentService);
  constructor(private router: Router) {}

  screen: Screen = 'welcome';

  ngOnInit(): void {
    // Quando o service sinalizar conclusão → ir para tela final
    this.svc.isComplete$.subscribe(done => {
      if (done) {
        this.router.navigate(['/complete']);
        this.screen = 'complete';
      }
    });
  }

  async onStart(): Promise<void> {
      this.router.navigate(['/chat']);
    console.log('Iniciando sessão...');
    await this.svc.startSession().then(() => {
      console.log('Sessão iniciada');
    }).catch(err => {
      console.error('Erro ao iniciar sessão:', err);
    });
  }

  onRestart(): void {
    this.router.navigate(['/']);
    this.screen = 'welcome';
  }
}