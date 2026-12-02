# ACTJTUDE

Sito vetrina dell'atelier ACTJTUDE (React + Vite), pubblicato su Cloudflare Pages.

## Variabili d'ambiente (Cloudflare Pages > Settings > Variables and Secrets)

| Variabile | Tipo | A cosa serve |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Secret | Token del bot che riceve le richieste |
| `TELEGRAM_CHAT_ID` | Secret | Chat in cui arrivano le richieste |
| `TURNSTILE_SECRET_KEY` | Secret | Chiave segreta di Cloudflare Turnstile (verifica anti-bot) |
| `VITE_TURNSTILE_SITE_KEY` | Variabile di build | Chiave pubblica di Turnstile, usata dal widget nei form |

Se le due chiavi Turnstile non sono impostate, i form funzionano ma senza verifica anti-bot.

Per lo sviluppo locale le variabili vanno in `.dev.vars` (mai committato).

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
