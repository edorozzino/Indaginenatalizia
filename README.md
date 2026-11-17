# 🎄❤️ Il caso del cuore a distanza

Mini-gioco a quiz/indagine di Natale per coppie a distanza.
Un solo file (`index.html`): HTML5 + Tailwind CSS (CDN) + JavaScript vanilla. Nessun build, nessun costo.

## Struttura

```
Indaginenatalizia/
├── index.html   ← tutto il gioco
├── cifra.html   ← strumento per te: cifra i link di video e PDF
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

Il sito è pubblico, quindi **nessun link è scritto in chiaro**: video e PDF sono cifrati
(AES-256) con la risposta alla domanda finale. Chi legge il codice vede solo testo illeggibile.
Maiuscole, accenti e spazi nella risposta non contano.

**Per inserire o cambiare i link:**
1. Carica video e PDF su **Google Drive** e condividili **"Con restrizioni"**, aggiungendo solo la sua Gmail.
   Così anche chi ottenesse il link non può aprirli.
2. Apri `cifra.html` (dal sito o in locale), scrivi la parola segreta e i due link, premi **Cifra**.
3. Incolla il risultato in `index.html` al posto della riga `segreto: {...},` dentro `lucchetto`.

Note:
- Lei deve aver fatto l'accesso a Google con l'account con cui hai condiviso i file.
- Su iPhone il video Drive dentro la pagina può non partire: sotto il player c'è il link *"Il video non parte? Aprilo qui"*.
- **Non** caricare video o PDF nel repository: lì sarebbero pubblici.

## 🚀 Deploy su GitHub Pages (5 minuti, gratis)

1. Crea un nuovo repository su [github.com/new](https://github.com/new) (es. `natale`). Deve essere **pubblico** se hai un account gratuito.
2. Carica i file:
   - **Dal browser**: *Add file → Upload files*, trascina `index.html` e `cifra.html` → *Commit changes*.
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

> ⚠️ Con un account gratuito il sito è pubblico: chiunque abbia il link può giocare, ma video e PDF restano protetti dal lucchetto e dalla condivisione Drive con restrizioni.

## Test in locale
Apri `index.html` direttamente nel browser, oppure:
```bash
python3 -m http.server 8000   # poi visita http://localhost:8000
```
Sul telefono prova la gag del bottone: il tocco lo fa scappare, sul computer basta avvicinare il mouse.
