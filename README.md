# IndiceXP — Angular 17 + Firebase

Formulário de avaliação de performance empresarial com chat simulando IA.

---

## 🚀 Setup em 4 passos

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar Firebase
Edite `src/environments/environment.ts` com suas credenciais:
```ts
export const environment = {
  production: false,
  firebase: {
    apiKey:            'SUA_API_KEY',
    authDomain:        'seu-projeto.firebaseapp.com',
    projectId:         'seu-projeto',
    storageBucket:     'seu-projeto.appspot.com',
    messagingSenderId: '000000000000',
    appId:             '1:000:web:xxxxxxxx'
  }
};
```

> Firebase Console → Configurações do projeto → Seus apps → Web → SDK

### 3. Ativar Firestore
Firebase Console → Build → Firestore Database → Create database

### 4. Rodar
```bash
ng serve
# http://localhost:4200
```

---

## 📁 Estrutura

```
src/app/
├── models/
│   ├── questions.data.ts       ← 22 perguntas configuráveis
│   └── assessment.model.ts     ← interface do documento Firestore
├── services/
│   └── assessment.service.ts   ← toda lógica + Firebase
└── components/
    ├── welcome/                ← tela inicial
    ├── chat/                   ← chat com IA
    └── complete/               ← tela de conclusão
```

---

## 🔥 Estrutura no Firestore

```
/assessments/{docId}
  sessionId:        string   (UUID)
  status:           "in_progress" | "completed"
  createdAt:        Timestamp
  updatedAt:        Timestamp   ← atualizado a cada resposta
  completedAt:      Timestamp
  performanceIndex: number    ← 0–100
  performanceTier:  string    ← "Inicial" | "Básico" | "Intermediário" | "Avançado" | "Excelência"
  answers: {
    nome, telefone, email, empresa,
    setor, porte, faturamento, crescimento, margem,
    clientes, retencao, nps, canais,
    processos, tecnologia,
    rh, turnover,
    inovacao, concorrencia, planejamento, maturidade,
    desafios
  }
```

---

## 🧮 Índice de Performance

Calculado a partir de 12 dimensões (exclui dados cadastrais e textos livres):
`crescimento, margem, retencao, nps, processos, tecnologia, rh, turnover (invertido), inovacao, concorrencia, planejamento, maturidade`

Fórmula: posição da opção escolhida / total de opções × 100, média simples.

---

## 🔒 Regras Firestore recomendadas

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /assessments/{id} {
      allow create: if true;
      allow read, update: if request.auth != null;
    }
  }
}
```

---

## 🔁 Git — primeiro push

```bash
git init
git add .
git commit -m "feat: IndiceXP - Angular 17 + Firebase assessment form"
git remote add origin https://github.com/seu-usuario/IndiceXP.git
git branch -M main
git push -u origin main
```"# indicexp-form" 
