// src/app/models/assessment.model.ts
import { Timestamp } from '@angular/fire/firestore';

export type AssessmentStatus = 'in_progress' | 'completed';

// ── Documento salvo no Firestore (/assessments/{id}) ──
export interface Assessment {
  id?: string;

  // Identificação
  sessionId: string;            // UUID gerado no início
  status: AssessmentStatus;

  // Timestamps
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
  completedAt?: Timestamp | Date;

  // Respostas — chave = question.id
  answers: Record<string, string>;

  // Calculado ao finalizar
  performanceIndex?: number;    // 0–100
  performanceTier?: string;     // 'Inicial' | 'Básico' | 'Intermediário' | 'Avançado' | 'Excelência'
}
