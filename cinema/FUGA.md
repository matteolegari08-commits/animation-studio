# Fuga al sale

Cortometraggio originale di 25 secondi con Gino, due turbine e una volante della polizia. Il film usa il palco, la regia, la lente, il sistema dei sottotitoli, il caricatore GLB e la pipeline di Animation Studio V20. Il tempo è assoluto e il montaggio comprende 16 inquadrature.

[Benchmark di produzione](FUGA-BENCHMARK.md) · [Sottotitoli italiani](episodes/fuga.srt)

## Riproduzione

Apri il file consegnato `Fuga-al-sale.html` in Chrome o Edge con WebGL 2 attivo. Clic o barra spaziatrice per avviare e mettere in pausa. L'audio determina il tempo e il film riparte alla fine. L'anteprima predefinita è larga 360 px per facilitare la visione su portatili. Si può aggiungere `?w=1080&t=3.3` all'indirizzo per vedere una posa a risoluzione piena. Su hardware lento il player può saltare fotogrammi. Il master MP4 è a 30 fps costanti.

## Rigenerare senza nuove chiamate vocali

Conserva la struttura del repository. Installa Python 3.11 o 3.12 e FFmpeg con FFprobe nel PATH. Dalla cartella `cinema`, esegui le prime due righe solo per preparare l'ambiente. In alternativa alla seconda riga imposta CAE_BROWSER sul percorso di Chromium.

```sh
python -m pip install -r requirements.txt
python -m playwright install chromium --only-shell
python fuga_score.py --from-html "/percorso/Fuga-al-sale.html"
python render.py --episode fuga --width 360 --preflight
python produce.py fuga --width 1080
python verify_fuga.py outputs/fuga/preview.html
```

L'audio a pagamento rimane privato e si recupera dall'HTML consegnato. Per rifare il mix partendo dalla seconda lettura originale di Nenneri (21,28 s), sostituisci il comando di estrazione con `python fuga_score.py "/percorso/Nenneri-Fuga.mp3"`. Il testo e la voce sono in `episodes/fuga.json`. La traccia musicale e gli effetti sono sintetizzati in Python con seme fisso. I tag di recitazione restano esclusi dai sottotitoli. Le battute usano le pause e gli intervalli della seconda lettura. Una nuova registrazione richiede di riallineare i tagli nel mixer e le didascalie in `episodes/fuga.js`.

## Risorse e verifiche

- `fuga.js` contiene Gino, la variante con berretto, la saliera animata e il viadotto. Le risorse si trovano nei pannelli Universal Library e Production tramite il registro delle estensioni.
- La volante è [Police del Car Kit di Kenney](https://kenney.nl/assets/car-kit), CC0, già disponibile in V20. Il file GLB è incorporato in fase di build. Il caricatore viene eseguito prima del setup. Le quattro ruote ruotano in base alla distanza percorsa.
- `verify_fuga.py` blocca HTTP e HTTPS, controlla il GLB e la durata, verifica il salto temporale e il play/pausa. Un secondo argomento facoltativo consente il confronto byte per byte con la cartella dei JPEG dello stesso renderer e della stessa versione del browser. Hardware e browser diversi possono produrre differenze.
- Per modificare esclusivamente il mix, rigenera il WAV e richiama produce.py. La cache video resta valida a parità di moduli e impostazioni.
