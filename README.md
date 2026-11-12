# 🎄❤️ Il caso del cuore a distanza

Mini-gioco a quiz/indagine di Natale per coppie a distanza.
Un solo file (`index.html`): HTML5 + Tailwind CSS (CDN) + JavaScript vanilla. Nessun build, nessun costo.

## Struttura

```
natale-a-distanza/
├── index.html          ← tutto il gioco
├── README.md
├── regalo/
│   └── regalo.pdf      ← (opzionale) il vero regalo, se lo carichi nel repo
└── video/
    └── noi.mp4         ← (opzionale) solo se usi un video locale
```

## ✏️ Personalizzazione

Apri `index.html` e modifica **solo** l'oggetto `CONFIG` in fondo al file:

| Chiave | Cosa fa |
|---|---|
| `nomi` | Il tuo nome e il suo |
| `welcome` | Titolo e sottotitolo della schermata iniziale |
| `parolaSegreta` | Parola che si svela lettera per lettera (es. `TI AMO`) |
| `domande` | Le domande. Per ogni opzione: `giusta: true` = corretta, `scappa: true` = bottone dispettoso che fugge |
| `battuteFuga` / `fugheMassime` | Battute mostrate quando il bottone scappa e dopo quante fughe si arrende |
| `finale` | Dedica (un paragrafo per riga dell'array) e firma |
| `video` | Il premio: `tipo` = `youtube`, `drive` o `file` + `src` |
| `pdf` | Il **vero regalo**: appare sotto il video dopo che lei apre il pacco |
| `saluto.whatsapp` | Il tuo numero (es. `393331234567`) per ricevere il bacio su WhatsApp |

### Video
- **YouTube** (consigliato): carica il video come **"Non in elenco"** e incolla il link.
- **Google Drive**: condividi il file come *"Chiunque abbia il link"* e incolla il link.
- **File locale**: mettilo in `video/` e usa `src: 'video/noi.mp4'`. Max ~50 MB (GitHub rifiuta file oltre 100 MB). Comprimilo in H.264 per lo smartphone.

### PDF (il vero regalo)
- **Nel repo**: metti il file in `regalo/regalo.pdf` (è già il valore di default).
- **Google Drive**: condividilo come *"Chiunque abbia il link"* e incolla il link in `pdf.src`; il gioco lo apre in anteprima.
- `src: ''` lo nasconde.

## 🚀 Deploy su GitHub Pages (5 minuti, gratis)

1. Crea un nuovo repository su [github.com/new](https://github.com/new) (es. `natale`). Deve essere **pubblico** se hai un account gratuito.
2. Carica i file:
   - **Dal browser**: *Add file → Upload files*, trascina `index.html` (+ cartelle `regalo/`, `video/` se servono) → *Commit changes*.
   - **Da terminale**:
     ```bash
     git init
     git add .
     git commit -m "Indagine di Natale 🎄"
     git branch -M main
     git remote add origin https://github.com/TUO-UTENTE/natale.git
     git push -u origin main
     ```
3. Vai su **Settings → Pages**. In *Build and deployment* scegli **Source: Deploy from a branch**, **Branch: `main`**, cartella **`/ (root)`** → *Save*.
4. Dopo 1–2 minuti il sito è online su `https://TUO-UTENTE.github.io/natale/`.
5. Mandale il link 💌

> ⚠️ Con un account gratuito il sito è pubblico: chiunque abbia il link può vederlo. Usa un nome di repo poco ovvio e un video YouTube "Non in elenco". Anche il PDF caricato nel repo è pubblico a chi conosce l'indirizzo.

## Test in locale
Apri `index.html` direttamente nel browser, oppure:
```bash
python3 -m http.server 8000   # poi visita http://localhost:8000
```
Sul telefono prova la gag del bottone: il tocco lo fa scappare, sul computer basta avvicinare il mouse.
