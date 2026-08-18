// src/app/services/assessment.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  CollectionReference,
  DocumentReference,
} from '@angular/fire/firestore';
import { BehaviorSubject, Observable } from 'rxjs';
import { Assessment } from '../models/assessment.model';
import { QUESTIONS, Question, RESPONSES_WITH_POINTS } from '../models/questions.data';

const TIERS: { min: number; label: string }[] = [
  { min: 87, label: 'RANKING FIVE'},
  { min: 67, label: 'Preparada para escala' },
  { min: 34, label: 'Em crescimento'},
  { min:  0, label: 'Em estruturação' },
];

const SCORED_IDS = [
  'crescimento','margem','retencao','nps','processos',
  'tecnologia','rh','turnover','inovacao','concorrencia',
  'planejamento','maturidade',
];

const INVERTED_IDS = ['turnover'];

@Injectable({ providedIn: 'root' })
export class AssessmentService {

  private firestore = inject(Firestore);
  private col: CollectionReference = collection(this.firestore, 'assessments');
  private docRef: DocumentReference | null = null;

  private _currentIndex$ = new BehaviorSubject<number>(0);
  private _answers$      = new BehaviorSubject<Record<string, string>>({});
  private _isTyping$     = new BehaviorSubject<boolean>(false);
  private _isComplete$   = new BehaviorSubject<boolean>(false);
  private _isSaving$     = new BehaviorSubject<boolean>(false);
  private _error$        = new BehaviorSubject<string | null>(null);

  readonly currentIndex$: Observable<number>                = this._currentIndex$.asObservable();
  readonly answers$:      Observable<Record<string,string>> = this._answers$.asObservable();
  readonly isTyping$:     Observable<boolean>               = this._isTyping$.asObservable();
  readonly isComplete$:   Observable<boolean>               = this._isComplete$.asObservable();
  readonly isSaving$:     Observable<boolean>               = this._isSaving$.asObservable();
  readonly error$:        Observable<string | null>         = this._error$.asObservable();

  get questions(): Question[]                  { return QUESTIONS; }
  get currentQuestion(): Question              { return QUESTIONS[this._currentIndex$.value]; }
  get answersSnapshot(): Record<string,string> { return this._answers$.value; }
  get progressPercent(): number {
    return Math.max(4, Math.round((this._currentIndex$.value / QUESTIONS.length) * 100));
  }
  get progressLabel(): string {
    return (this._currentIndex$.value + 1) + '/' + QUESTIONS.length;
  }

  async startSession(): Promise<void> {
    try {
      const sessionId = crypto.randomUUID();
      const payload = {
        sessionId,
        status:    'in_progress',
        answers:   {},
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      this.docRef = await addDoc(this.col, payload);
    } catch (err) {
      this._error$.next('Erro ao iniciar sessão. Verifique a conexão com o Firebase.');
      console.error('[AssessmentService] startSession:', err);
    }
  }

  private async saveAnswer(answers: Record<string, string>): Promise<void> {
    let points = await this.getAnswerPontuation(answers);
    if (!this.docRef) return;
    try {
      await updateDoc(this.docRef, { answers, updatedAt: serverTimestamp(), points });
    } catch (err) {
      console.error('[AssessmentService] saveAnswer:', err);
    }
  }

  private async getAnswerPontuation(answers: Record<string, string>): Promise<number> {
    let totalScore = 0;
    for (const a in answers) {
      const q = RESPONSES_WITH_POINTS.find(r => r.text === answers[a]);
      if (!q) continue;
      totalScore += q.points;
    }
    console.log('> TOTAL SCORE:', totalScore);
    return totalScore;
  }

  private async completeAssessment(answers: Record<string, string>): Promise<void> {
    console.log('Completing assessment with answers:', answers);
    if (!this.docRef) return;
    this._isSaving$.next(true);
    try {
      const performanceIndex = this.calcIndex(answers);
      const performanceTier  = this.getTier(performanceIndex);
      await updateDoc(this.docRef, {
        answers,
        status: 'completed',
        completedAt: serverTimestamp(),
        updatedAt:   serverTimestamp(),
        performanceIndex,
        performanceTier,
      });
    } catch (err) {
      this._error$.next('Erro ao salvar avaliação. Tente novamente.');
      console.error('[AssessmentService] completeAssessment:', err);
    } finally {
      this._isSaving$.next(false);
    }
  }

  async submitAnswer(value: string): Promise<void> {
    console.log('Submitting answer:', value);
    const q       = this.currentQuestion;
    const updated = { ...this._answers$.value, [q.id]: value };
    this._answers$.next(updated);
    await this.saveAnswer(updated);

    const nextIdx = this._currentIndex$.value + 1;

    if (nextIdx < QUESTIONS.length) {
      this._isTyping$.next(true);
      const delay = 800 + Math.random() * 700;
      setTimeout(() => {
        this._isTyping$.next(false);
        this._currentIndex$.next(nextIdx);
      }, delay);
    } else {
      this._isTyping$.next(true);
      await this.completeAssessment(updated);
      setTimeout(() => {
        this._isTyping$.next(false);
        this._isComplete$.next(true);
      }, 1200);
    }
  }

  private calcIndex(answers: Record<string, string>): number {
   let totalScore = 0;
    for (const a in answers) {
      const q = RESPONSES_WITH_POINTS.find(r => r.text === answers[a]);
      if (!q) continue;
      totalScore += q.points;
    }
    console.log('> TOTAL SCORE:', totalScore);
    return totalScore;
  }

  private getTier(index: number): string {
    console.log('Calculating tier for index:', index);
    return TIERS.find(t => index >= t.min)?.label ?? 'EM ESTRUTURAÇÃO';
  }

  reset(): void {
    this._currentIndex$.next(0);
    this._answers$.next({});
    this._isTyping$.next(false);
    this._isComplete$.next(false);
    this._isSaving$.next(false);
    this._error$.next(null);
    this.docRef = null;
    this.startSession();
  }
}
