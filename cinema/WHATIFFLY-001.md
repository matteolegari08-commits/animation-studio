# Whatiffly 001 · The Worst First Date

Film di 25 secondi con 23 inquadrature, in inglese americano. Il protagonista si chiama Jake. Mia è il nome interno del secondo modello. Il cliente dell'apertura è una variante di Jake, con occhiali, dolce e glassa sulle guance. Il suo fumetto è muto. La sedia a destra ha una gamba crepata e fasciata, mostrata due volte prima della rottura.

## Sorgenti e riproduzione

- [Scena](episodes/whatiffly001.js) con regia V20, battute e indicatori agganciati alle teste mediante proiezione della camera dopo il render. Gli inserti sugli oggetti omettono le etichette quando i volti non sono in campo.
- [Modelli e set](firstdate.js) con [identificativi e controlli](ASSET-INDEX.md). Il movimento di seduta restituito dalla sedia controlla il bacino. Ogni posa deriva dal tempo assoluto.
- [Sottotitoli inglesi](episodes/whatiffly001.srt) con le 13 frasi del parlato. Nel film le parole evidenziate usano il progresso entro ciascuna frase. Non sovrapporre un secondo livello di sottotitoli stampati.
- [Montaggio del parlato](whatiffly_sync.py), [musica ed effetti](whatiffly_score.py), [verifiche](verify_whatiffly.py). Le due registrazioni originali e il mix restano privati.

Per ricostruire il master con le voci approvate, seguire i prerequisiti in [README](README.md) e copiare il file HTML consegnato in locale nella cartella cinema. Dalla stessa cartella, estrarre il solo mix PCM già incorporato. Nessuna chiamata a ElevenLabs è necessaria.

```sh
python -c "from pathlib import Path; import base64; h=Path('Whatiffly-001-The-Worst-First-Date.html').read_text(encoding='utf-8'); Path('episodes/whatiffly001.wav').write_bytes(base64.b64decode(h.split('data:audio/wav;base64,')[1].split(chr(34))[0]))"
python render.py --episode whatiffly001 --width 360 --preflight
python produce.py whatiffly001 --width 1080
python verify_whatiffly.py panels offline compare
```

Per controllare la sola animazione basta il comando di preflight, anche senza il mix. Il confronto dei JPEG richiede lo stesso browser e dispositivo usati per calcolare i frame locali. Impostare CAE_BROWSER se Playwright usa un eseguibile locale. Il test dei pannelli avvia un server locale su 127.0.0.1. Nel player offline il tempo segue l'audio. Su hardware lento si possono saltare fotogrammi durante la riproduzione interattiva.

## Riedizione con le take private

Liam (TX3LPaxmHKxFdv7VOQHJ) ha registrato in ordine le due frasi della voce narrante e le tre di Jake. Libby (ONj3VvKVfYlrWHLOjfGl) ha registrato la domanda e la rassicurazione. Per modificare il missaggio originale, decodificare le rispettive take complete in voice0.wav e voice1.wav, mono PCM 16 bit a 48 kHz. Eseguire prima `python whatiffly_sync.py` per ricostruire la curva di apertura della bocca, poi `python whatiffly_score.py`. I tagli sono specifici di queste take. Una nuova registrazione richiede un riallineamento. Il player privato include il mix finale stereo e non le tracce isolate.

## Revisione

Il branch contiene solo sorgenti e documentazione. L'aggiunta dell'episodio alla galleria, il merge e la disponibilità in Cinema Studio su Pages richiedono l'approvazione del proprietario. Mantenere privati file vocali, WAV, anteprima con voci e master anche dopo l'approvazione.
