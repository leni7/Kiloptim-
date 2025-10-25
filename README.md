# Kiloptim – Prototype (Next.js + Tailwind)

Prototype interactif pour une maquette **déployable sur Vercel** en quelques minutes.

## ⚙️ Prérequis
- Node.js 18+ (ou utiliser l'UI Vercel qui installe tout automatiquement)

## ▶️ Lancer en local
```bash
npm install
npm run dev
# puis ouvrir http://localhost:3000
```

## 🚀 Déployer sur Vercel (recommandé)
1. Créez un compte sur https://vercel.com si besoin.
2. Cliquez sur **New Project** → **Import** votre repo Git (ou utilisez "Deploy" depuis la CLI `vercel`).
3. Laissez les réglages par défaut (framework détecté: Next.js).
4. **Deploy** → Vercel construit et vous donne une URL du type `https://kiloptim-xxxxx.vercel.app`.

> Alternative: Netlify fonctionne aussi, mais Vercel est le plus simple pour Next.js.

## 🧱 Stack
- Next.js (App Router)
- TypeScript
- TailwindCSS

## 🔒 Notes
- Cette maquette est **100% front** (pas de base de données). Idéal pour un rendu visuel.
- Pour un MVP avec vraie persistance (Supabase / API routes), on pourra ajouter des endpoints `/app/api/...`.
