import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
   isScrolled = false;
  isMobileMenuOpen = false;
  animatedScore = 0;
  animatedCompanies = 0;
  animatedEvaluations = 0;
  animatedProductivity = 0;
  private hasAnimated = false;

  testimonials = [
    {
      name: 'Carla Mendonça',
      role: 'VP de Pessoas · TechBrasil S.A.',
      initials: 'CM',
      text: 'O ÍndiceXP transformou como enxergamos a evolução das equipes. Em 3 meses, nossa taxa de retenção subiu 28% após agirmos nos insights gerados pela plataforma.',
    },
    {
      name: 'Rafael Augusto',
      role: 'CEO · Grupo Meridian',
      initials: 'RA',
      text: 'Finalmente temos um índice objetivo para decisões de promoção e investimento em talentos. O dashboard em tempo real é um diferencial que nenhum concorrente oferece.',
    },
    {
      name: 'Beatriz Lemos',
      role: 'Diretora de RH · Ventura Corp',
      initials: 'BL',
      text: 'A classificação por tiers (A–D) deu clareza ao nosso plano de desenvolvimento. Agora sabemos exatamente onde investir e quem reconhecer. Resultado: produtividade +41%.',
    },
  ];

  benefits = [
    { icon: 'score',    title: 'Score 0–100',              desc: 'Índice de performance inteligente calculado com IA, refletindo a evolução real de cada colaborador.' },
    { icon: 'tier',     title: 'Tiers A–D',                desc: 'Classificação automatizada para decisões ágeis de promoção, desenvolvimento e reconhecimento.' },
    { icon: 'team',     title: 'Análise de Equipes',       desc: 'Visualize performance por setor, time e liderança. Identifique gargalos instantaneamente.' },
    { icon: 'growth',   title: 'Insights de Crescimento',  desc: 'Relatórios preditivos que antecipam tendências e recomendam ações concretas para a organização.' },
    { icon: 'realtime', title: 'Dashboards em Tempo Real', desc: 'Dados atualizados continuamente com visualizações interativas e exportação para relatórios executivos.' },
    { icon: 'security', title: 'Segurança Enterprise',     desc: 'LGPD compliant, criptografia de ponta a ponta, SSO e permissões granulares por função.' },
  ];

  steps = [
    { number: '01', title: 'Coleta Inteligente de Dados',       desc: 'Integre suas fontes de RH, aplique avaliações estruturadas e colete dados comportamentais. Nossa IA padroniza e valida cada input automaticamente.' },
    { number: '02', title: 'Cálculo do Índice de Performance',  desc: 'O motor analítico processa mais de 40 variáveis, aplica pesos contextuais e gera o score final (0–100) com justificativas por dimensão.' },
    { number: '03', title: 'Visualização de Insights',          desc: 'Acesse dashboards interativos com gráficos de evolução, ranking por tier e recomendações acionáveis para líderes e RH.' },
  ];

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 40;
    if (!this.hasAnimated && window.scrollY > 300) {
      this.hasAnimated = true;
      this.startCounters();
    }
  }

  ngOnInit() {
    setTimeout(() => this.startCounters(), 800);
  }

  ngOnDestroy() {}

  startCounters() {
    this.animateCounter('animatedScore', 87, 35);
    this.animateCounter('animatedCompanies', 340, 7);
    this.animateCounter('animatedEvaluations', 10000, 2);
    this.animateCounter('animatedProductivity', 43, 28);
  }

  animateCounter(prop: string, target: number, speed: number) {
    let current = 0;
    const step = Math.ceil(target / (900 / speed));
    const iv = setInterval(() => {
      current = Math.min(current + step, target);
      (this as any)[prop] = current;
      if (current >= target) clearInterval(iv);
    }, speed);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
