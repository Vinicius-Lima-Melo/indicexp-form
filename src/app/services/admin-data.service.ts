// src/app/services/admin-data.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  query,
  orderBy,
  limit,
  where,
  getCountFromServer,
  getDocs,
  Timestamp,
} from '@angular/fire/firestore';
import { Observable, from, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface AssessmentRow {
  id:               string;
  nome:             string;
  telefone:         string;
  email:            string;
  empresa:          string;
  setor:            string;
  porte:            string;
  status:           string;
  performanceIndex: number;
  performanceTier:  string;
  createdAt:        Date;
  completedAt?:     Date;
  answers:          Record<string, string>;
}

export interface DashStats {
  total:        number;
  completed:    number;
  avgIndex:     number;
  tierCounts:   Record<string, number>;
  setorCounts:  Record<string, number>;
  lastWeek:     number;
}

@Injectable({ providedIn: 'root' })
export class AdminDataService {

  private fs = inject(Firestore);
  private col = collection(this.fs, 'assessments');

  // ── Lista todas as avaliações (tempo real) ───────────────────────────
  getAssessments(limitN = 100): Observable<AssessmentRow[]> {
    const q = query(this.col, orderBy('createdAt', 'desc'), limit(limitN));
    return (collectionData(q, { idField: 'id' }) as Observable<any[]>).pipe(
      map(docs => docs.map(d => this.mapRow(d))),
      catchError(() => of([]))
    );
  }

  // ── Avaliações concluídas apenas ─────────────────────────────────────
  getCompleted(): Observable<AssessmentRow[]> {
    const q = query(
      this.col,
      where('status', '==', 'completed'),
      orderBy('completedAt', 'desc'),
      limit(200)
    );
    return (collectionData(q, { idField: 'id' }) as Observable<any[]>).pipe(
      map(docs => docs.map(d => this.mapRow(d))),
      catchError(() => of([]))
    );
  }

  // ── Stats para o dashboard ────────────────────────────────────────────
  async getStats(): Promise<DashStats> {
    try {
      // Totais
      const allSnap  = await getDocs(query(this.col));
      const doneSnap = await getDocs(query(this.col, where('status', '==', 'completed')));

      const docs = doneSnap.docs.map(d => d.data() as any);

      // Média de índice
      const indexes = docs
        .map((d: any) => d.performanceIndex)
        .filter((v: any) => typeof v === 'number');
      const avgIndex = indexes.length
        ? Math.round(indexes.reduce((a: number, b: number) => a + b, 0) / indexes.length)
        : 0;

      // Contagem por tier
      const tierCounts: Record<string, number> = {};
      docs.forEach((d: any) => {
        const tier = d.performanceTier ?? 'Sem tier';
        tierCounts[tier] = (tierCounts[tier] ?? 0) + 1;
      });

      // Contagem por setor
      const setorCounts: Record<string, number> = {};
      allSnap.docs.forEach(d => {
        const setor = (d.data() as any)?.answers?.setor ?? 'N/D';
        setorCounts[setor] = (setorCounts[setor] ?? 0) + 1;
      });

      // Última semana
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const lastWeek = allSnap.docs.filter(d => {
        const ts = (d.data() as any).createdAt as Timestamp;
        return ts?.toDate?.() >= weekAgo;
      }).length;

      return {
        total:     allSnap.size,
        completed: doneSnap.size,
        avgIndex,
        tierCounts,
        setorCounts,
        lastWeek,
      };
    } catch {
      return { total: 0, completed: 0, avgIndex: 0, tierCounts: {}, setorCounts: {}, lastWeek: 0 };
    }
  }

  // ── Mapper ────────────────────────────────────────────────────────────
  private mapRow(d: any): AssessmentRow {
    return {
      id:               d.id,
      nome:             d.answers?.nome             ?? '—',
      telefone:         d.answers?.telefone         ?? '—',
      email:            d.answers?.email            ?? '—',
      empresa:          d.answers?.empresa          ?? '—',
      setor:            d.answers?.setor            ?? '—',
      porte:            d.answers?.porte            ?? '—',
      status:           d.status                   ?? '—',
      performanceIndex: d.performanceIndex         ?? 0,
      performanceTier:  d.performanceTier          ?? '—',
      createdAt:        d.createdAt?.toDate?.()    ?? new Date(),
      completedAt:      d.completedAt?.toDate?.()  ?? undefined,
      answers:          d.answers                  ?? {},
    };
  }
}