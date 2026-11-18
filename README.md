# 🎄❤️ Il caso del cuore a distanza

Mini-gioco a quiz/indagine di Natale per coppie a distanza.
Un solo file (`index.html`): HTML5 + Tailwind CSS (CDN) + JavaScript vanilla. Nessun build, nessun costo.

## Struttura

```
Indaginenatalizia/
├── index.html          ← tutto il gioco
├── regalo/             ← video, PDF e pagine del PDF, CIFRATI (illeggibili senza parola)
│   ├── a.bin           ← video
│   ├── b.bin           ← PDF
│   └── c1.bin …        ← pagine del PDF come immagini
├── strumenti/
│   └── cifra.mjs       ← strumento per te: cifra i file con la parola segreta
└── README.md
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
| `lucchetto` | Domanda finale e **link cifrati** di video e PDF |
| `pdf` | Testi del riquadro del vero regalo |
| `saluto.whatsapp` | Il tuo numero (es. `393331234567`) per ricevere il bacio su WhatsApp |

## 🔐 Video e PDF protetti

Il sito è pubblico, ma video e PDF stanno in `regalo/` **cifrati** (AES-256-GCM, chiave
ricavata dalla parola segreta con PBKDF2, 600.000 iterazioni). Chi li scarica dal repository
vede solo dati illeggibili. Quando lei scrive la parola giusta, il suo telefono li scarica
e li decifra: il video parte nella pagina e le pagine del PDF si aprono in un visualizzatore,
con il pulsante per scaricare il PDF originale.

Nella parola segreta maiuscole e spazi non contano; simboli e numeri sì.

**Per cambiare file o parola** (serve Node.js 20+):
```bash
# 1. (consigliato) video in H.264 720p, leggero e compatibile con tutti i telefoni
ffmpeg -i originale.mp4 -vf scale=-2:720 -c:v libx264 -crf 26 -preset veryfast \
       -c:a aac -b:a 128k -movflags +faststart video.mp4
# 2. pagine del PDF come immagini (per vederle bene da smartphone)
pdftoppm -jpeg -r 150 regalo.pdf pagina
# 3. cifra tutto e copia la riga `segreto: {...},` in index.html → CONFIG.lucchetto
node strumenti/cifra.mjs "LaTuaParola" video.mp4 regalo.pdf pagina-1.jpg pagina-2.jpg
```

⚠️ Non caricare mai nel repository i file originali non cifrati.

## 🚀 Deploy su GitHub Pages (5 minuti, gratis)

1. Crea un nuovo repository su [github.com/new](https://github.com/new) (es. `natale`). Deve essere **pubblico** se hai un account gratuito.
2. Carica i file:
   - **Dal browser**: *Add file → Upload files*, trascina `index.html` e la cartella `regalo/` → *Commit changes*.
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

> ⚠️ Con un account gratuito il sito è pubblico: chiunque abbia il link può giocare, ma video e PDF restano cifrati e si aprono solo con la parola segreta.

## Test in locale
Apri `index.html` direttamente nel browser, oppure:
```bash
python3 -m http.server 8000   # poi visita http://localhost:8000
```
Sul telefono prova la gag del bottone: il tocco lo fa scappare, sul computer basta avvicinare il mouse.
