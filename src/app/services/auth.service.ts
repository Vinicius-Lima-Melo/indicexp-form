// src/app/services/auth.service.ts
import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  signOut,
  user,
  User,
} from '@angular/fire/auth';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, from } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private auth   = inject(Auth);
  private router = inject(Router);

  // Stream do usuário autenticado (null = não logado)
  readonly user$: Observable<User | null> = user(this.auth);

  private _error$ = new BehaviorSubject<string | null>(null);
  private _loading$ = new BehaviorSubject<boolean>(false);

  readonly error$   = this._error$.asObservable();
  readonly loading$ = this._loading$.asObservable();

  // ── Login ────────────────────────────────────────────────────────────
  async login(email: string, password: string): Promise<void> {
    this._error$.next(null);
    this._loading$.next(true);
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      await this.router.navigate(['/admin-dashboard']);
    } catch (err: any) {
      this._error$.next(this.parseError(err.code));
    } finally {
      this._loading$.next(false);
    }
  }

  // ── Logout ───────────────────────────────────────────────────────────
  async logout(): Promise<void> {
    await signOut(this.auth);
    await this.router.navigate(['/admin-login']);
  }

  // ── Usuário atual (síncrono) ─────────────────────────────────────────
  get currentUser(): User | null {
    return this.auth.currentUser;
  }

  // ── Tradução de erros Firebase Auth ─────────────────────────────────
  private parseError(code: string): string {
    const map: Record<string, string> = {
      'auth/user-not-found':    'Usuário não encontrado.',
      'auth/wrong-password':    'Senha incorreta.',
      'auth/invalid-email':     'E-mail inválido.',
      'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
      'auth/invalid-credential':'E-mail ou senha incorretos.',
    };
    return map[code] ?? 'Erro ao autenticar. Verifique suas credenciais.';
  }
}