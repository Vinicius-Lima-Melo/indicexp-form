// src/app/components/complete/complete.component.ts
import { Component, inject, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssessmentService } from '../services/assessment.service';

@Component({
  selector: 'app-complete',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './complete.component.html',
  styleUrls: ['./complete.component.scss'],
})
export class CompleteComponent implements OnInit {

  @Output() restart = new EventEmitter<void>();

  private svc = inject(AssessmentService);

  nome:    string = '';
  empresa: string = '';

  ngOnInit(): void {
    const answers = this.svc.answersSnapshot;

    this.nome =
      answers['nome'] ?? '';

    this.empresa =
      answers['empresa'] ?? '';
  }

  onRestart(): void {
    this.restart.emit();
  }
}
