// src/app/components/welcome/welcome.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AssessmentService } from '../services/assessment.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss'],
})
export class WelcomeComponent {
  constructor(private router: Router, 
    private svc: AssessmentService
  ) {}

  
  async onStart(): Promise<void> {
    console.log('Iniciando sessão...');
    await this.svc.startSession().then(() => {
      this.router.navigate(['/chat']);
      console.log('Sessão iniciada');
    }).catch(err => {
      console.error('Erro ao iniciar sessão:', err);
    });
  }
}