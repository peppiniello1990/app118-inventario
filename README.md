# 118 Inventario — progetto pronto per APK

Questo progetto è configurato con Expo + EAS per creare un APK Android.

## Metodo consigliato: EAS Build

Prerequisiti:
- Node.js LTS
- un account Expo gratuito

Comandi:

```bash
npm install
npx eas login
npx eas build:configure
npx eas build -p android --profile preview
```

Il profilo `preview` è configurato per produrre direttamente un file `.apk` installabile su Android.

Al termine della build, EAS fornisce un link per scaricare l'APK.

## Test locale

```bash
npm install
npx expo start
```

## Nota

Questa versione è un prototipo semplice: Inventario, Carico, Scarico e Storico.
I dati non sono ancora sincronizzati tra dispositivi. Per un uso reale nel 118 conviene aggiungere in seguito database condiviso, autenticazione, backup e audit dei movimenti.
