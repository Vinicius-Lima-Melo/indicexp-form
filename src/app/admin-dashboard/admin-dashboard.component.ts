// src/app/components/admin/dashboard/admin-dashboard.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QUESTIONS } from '../models/questions.data';
import { AdminDataService, DashStats, AssessmentRow } from '../services/admin-data.service';
import { AuthService } from '../services/auth.service';

const SETOR_COLORS = [
  '#F5A623','#3FB950','#58A6FF','#FF7B72',
  '#D2A8FF','#79C0FF','#56D364','#FFA657',
];

const TIER_ORDER = ['RANKING FIVE','Preparada para escala','Em crescimento','Em estruturação'];

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit {

  auth      = inject(AuthService);
  private dataSvc = inject(AdminDataService);

  // ── Tabs ─────────────────────────────────────────────────────────────
  activeTab: 'dashboard' | 'list' = 'dashboard';

  // ── Dashboard ────────────────────────────────────────────────────────
  stats:       DashStats | null = null;
  loadingStats = true;
  tierOrder    = TIER_ORDER;

  // ── List ─────────────────────────────────────────────────────────────
  rows:         AssessmentRow[] = [];
  loadingRows   = true;
  search        = '';
  filterStatus  = '';
  selected:     AssessmentRow | null = null;

  ngOnInit(): void {
    this.loadStats();
    this.loadRows();
  }

  // ── Loaders ───────────────────────────────────────────────────────────
  async loadStats(): Promise<void> {
    this.loadingStats = true;
    this.stats = await this.dataSvc.getStats();
    this.loadingStats = false;
  }

  loadRows(): void {
    this.loadingRows = true;
    this.dataSvc.getAssessments(200).subscribe(rows => {
      this.rows        = rows;
      this.loadingRows = false;
    });
  }

  // ── Computed ──────────────────────────────────────────────────────────
  get completionRate(): number {
    if (!this.stats?.total) return 0;
    return Math.round((this.stats.completed / this.stats.total) * 100);
  }

  get filteredRows(): AssessmentRow[] {
    const s = this.search.toLowerCase();
    return this.rows.filter(r => {
      const matchSearch = !s || [r.nome, r.empresa, r.setor, r.email].some(v => v.toLowerCase().includes(s));
      const matchStatus = !this.filterStatus || r.status === this.filterStatus;
      return matchSearch && matchStatus;
    });
  }

  get topSetores(): { name: string; count: number; pct: number; color: string }[] {
    if (!this.stats) return [];
    const entries = Object.entries(this.stats.setorCounts)
      .sort(([,a],[,b]) => b - a)
      .slice(0, 6);
    const max = entries[0]?.[1] ?? 1;
    return entries.map(([name, count], i) => ({
      name, count,
      pct: Math.round((count / max) * 100),
      color: SETOR_COLORS[i % SETOR_COLORS.length],
    }));
  }

  getTierPct(tier: string): number {
    if (!this.stats) return 0;
    const max = Math.max(...Object.values(this.stats.tierCounts), 1);
    return Math.round(((this.stats.tierCounts[tier] ?? 0) / max) * 100);
  }

  // ── Gauge SVG ─────────────────────────────────────────────────────────
  get gaugeColor(): string {
    const v = this.stats?.avgIndex ?? 0;
    if (v >= 80) return '#3FB950';
    if (v >= 60) return '#58A6FF';
    if (v >= 40) return '#F5A623';
    if (v >= 20) return '#FFA657';
    return '#FF7B72';
  }

  get avgTier(): string {
    const v = this.stats?.avgIndex ?? 0;
    if (v >= 87) return 'RANKING FIVE';
    if (v >= 67) return 'Preparada para escala';
    if (v >= 34) return 'Em crescimento';
    if (v >= 0) return 'Em estruturação';
    return 'Em estruturação';
  }

  // Arco SVG: 188px = comprimento total do semicírculo (raio 60, π * 60)
  get gaugeDash(): string { return '188 188'; }
  get gaugeOffset(): number {
    const v = this.stats?.avgIndex ?? 0;
    return 188 - (v / 100) * 188;
  }

  // ── Table helpers ─────────────────────────────────────────────────────
  indexClass(v: number): string {
    if (v >= 87) return 'idx-green';
    if (v >= 67) return 'idx-blue';
    if (v >= 34) return 'idx-gold';
    if (v >= 0) return 'idx-orange';
    return 'idx-red';
  }

  scoreColor(v: number): string {
    if (v >= 87) return '#3FB950';
    if (v >= 67) return '#58A6FF';
    if (v >= 34) return '#F5A623';
    if (v >= 0  ) return '#FFA657';
    return '#FF7B72';
  }

  openDetail(row: AssessmentRow):  void { this.selected = row; }
  closeDetail(): void { this.selected = null; }

  getAnswerEntries(answers: Record<string, string>): { label: string; value: string }[] {
    const labelMap = Object.fromEntries(QUESTIONS.map(q => [q.id, q.id]));
    // Mapa amigável de labels
    const friendly: Record<string, string> = {
      nome:'Nome', telefone:'Telefone', email:'E-mail', empresa:'Empresa',
      setor:'Setor', porte:'Porte', faturamento:'Faturamento', crescimento:'Crescimento',
      margem:'Margem Líquida', clientes:'Base de Clientes', retencao:'Retenção',
      nps:'NPS', canais:'Canais de Venda', processos:'Processos',
      tecnologia:'Tecnologia', rh:'Gestão de Pessoas', turnover:'Turnover',
      inovacao:'Inovação', concorrencia:'Concorrência', planejamento:'Planejamento',
      maturidade:'Maturidade de Gestão', desafios:'Maiores Desafios',
    };
    return Object.entries(answers).map(([k, v]) => ({
      label: friendly[k] ?? k,
      value: v,
    }));
  }

  async logout(): Promise<void> {
    await this.auth.logout();
  }
}
