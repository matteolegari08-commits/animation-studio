# L’ultima ciambella

**Un corto di 25 secondi con tre personaggi e 15 inquadrature.** Due clienti si contendono l’ultima ciambella in vetrina. Un anatroccolo ha progetti diversi.

Il codice è nella branch `cinema/ultima-ciambella`. L'indirizzo GitHub Pages continua a mostrare Production 13. Il renderer del corto importa il rig, i volti, le pose, le primitive e la copia di Three.js presenti nello Studio. Il nuovo percorso è indipendente dai pannelli del visualizzatore.

## Riproduzione

Per vedere il risultato basta l'MP4 allegato. Per rigenerarlo scarica [la branch in ZIP](https://github.com/matteolegari08-commits/animation-studio/archive/refs/heads/cinema/ultima-ciambella.zip) ed estrai tutto. Conserva insieme le cartelle `cinema`, `src` e `vendor`.

Servono Python 3.11 o 3.12, FFmpeg e FFprobe nel PATH. La prima installazione richiede internet per le dipendenze Python e Chromium. Non servono account per servizi vocali, chiavi API, Blender o modelli da scaricare. Esegui i seguenti comandi nella cartella **cinema**. Su Windows si può usare PowerShell con `py` al posto di `python` se necessario.

```sh
python -m pip install -r requirements.txt
python -m playwright install chromium --only-shell
python produce.py
```

Dopo l'installazione basta **`python produce.py`**. I risultati sono nella cartella `outputs/ciambella`.

| Risultato | Uso |
| --- | --- |
| `ciambella-1080.mp4` | Master verticale H.264, audio AAC stereo a 48 kHz |
| `preview.html` | Anteprima interattiva offline. Apri con Chrome o Edge, clic o spazio per play e pausa. L'audio governa il tempo. |
| `ciambella-1080.json` | Tempi, dispositivo, verifica fotogrammi e confronto dell'audio decodificato con il WAV |

Il master usa 750 fotogrammi calcolati a 1080 × 1920. Il nome del file indica la larghezza. **La velocità del browser non imposta la cadenza dell'MP4**. Il browser può saltare fotogrammi durante l'anteprima.

### Sul portatile con 8 GB

- Per la sola anteprima esegui `python produce.py --only-html`. Puoi aggiungere `?w=270&t=15.8` all'indirizzo dell'HTML per una posa leggera.
- Per controllare alcuni snodi esegui `python render.py --width 360 --stills 0.4 3.5 9.8 13.5 15.9 19.56 21.3 24.5`. Il programma salva le pose in `proof` e verifica che la prima sia identica dopo il salto temporale.
- Per una bozza video esegui `python produce.py --width 360`. Per l'uscita a piena risoluzione ometti il parametro. Il programma usa SwiftShader per impostazione predefinita. Con `--gpu` consente al browser di selezionare il dispositivo. Verifica nel report quale ha usato.
- Ogni processo genera un solo episodio per volta. Per riprendere un lavoro interrotto rilancia lo stesso comando. La cartella `frames-*` dipende dai moduli incorporati, dal cast importato, dalla larghezza e dal percorso grafico. Cambiare soltanto il mix consente di riusare i fotogrammi. Il controllo dei JPEG già presenti verifica header, dimensioni e marcatore finale. L'export finale decodifica l'intero video.
- Lascia spazio per la sequenza JPEG e il master. Dopo l'approvazione puoi archiviare o eliminare la relativa cartella `frames-*`. Le bozze e le versioni precedenti hanno cartelle distinte. Una diversa versione del browser può dare differenze nei pixel.

## Creare altri episodi

L'esempio più corto è [episodes/prova.js](episodes/prova.js). La regia del benchmark è in [episodes/ciambella.js](episodes/ciambella.js). Un episodio esporta `duration` in secondi, `shots`, `cues` e `setup`. È possibile disegnare accenti grafici con `overlay`. La durata moltiplicata per 30 deve essere intera.

1. Crea `episodes/nome.js`. Fornisci la colonna sonora in `episodes/nome.wav` in PCM, con la stessa durata. Per il benchmark è già presente il generatore [score.py](score.py). Un WAV con il nome dell'episodio ha la precedenza anche sulla colonna sonora generata.
2. In `setup` crea oggetti e materiali una volta sola. Conserva i riferimenti. Restituisci una funzione del tempo che assegna pose, proprietà degli oggetti e parametri di luce. Per i movimenti usa una funzione del tempo assoluto e un seme fisso. Un contatore incrementale rende inaffidabili ripresa e salti.
3. Controlla prima le pose con `python render.py --episode nome --width 360 --stills 0 0.5`. Poi esegui `python produce.py nome`. Più episodi possono andare in coda con `python produce.py primo secondo terzo`. Un errore interrompe la coda e conserva i fotogrammi prodotti.

### Usare il cast dello Studio

Esporta una volta il backup `character-library.json` dal visualizzatore. Tienilo fuori dal repository. Solo se l'episodio importa `studio/characters`, passa il percorso tramite `--library` sia per le prove sia per l'export. Il programma legge il JSON v1 senza modificare il browser. Il backup viene incluso nel pacchetto HTML locale se lo passi al comando. Condividi il solo MP4 se contiene personaggi privati.

```js
import { character } from 'studio/characters';
// All'interno di setup
const lea = player(scene, character('Lea', { scarf: '#c32b67' }));
// Nella funzione di aggiornamento dell'episodio
lea.act(t, { mood: 'idea', yaw: 0.33, look: 0.85 }, 'gesture');
```

Puoi usare un ID se due personaggi hanno lo stesso nome. Per provare l'esempio, il backup deve contenere un personaggio chiamato Prova. In alternativa `python test_pipeline.py` usa un cast temporaneo e genera un secondo di prova, con verifica di ricerca temporale, montaggio e audio.

### Componenti disponibili per la regia

| Modulo | Contratto |
| --- | --- |
| [stage.js](stage.js) | `player` crea un rig dello Studio. `act(t, override, clip)` sovrascrive i canali della posa. `pose` accetta una posa completa. `sockets` permette di fissare oggetti alle mani. `beat(t)` offre rampe, impulsi, intervalli, stati e valori interpolati. |
| [lens.js](lens.js) | Ogni inquadratura ha istante iniziale, traiettorie `eye` e `aim`, campo visivo, inclinazione, sfocatura e scarto focale. La profondità è calibrata sul piano vicino 0,05 e lontano 60 della camera. Cambiandoli, aggiorna anche la ricostruzione nello shader. |
| [bakery.js](bakery.js) | `cafe`, `pastry`, `saucer`, `cup` e forme tornite. Cambia palette e seme o combina gli oggetti in altri set. La tazza espone superficie, materiale del liquido e gruppo radice. |
| [cast.js](cast.js) | Anatroccolo articolato, fiocco, capelli e macchie applicabili al rig. |
| [effects.js](effects.js) | Corona di liquido deformabile, gocce balistiche, onde, ombrellino e riflessi disegnati. |
| [captions.js](captions.js) | Tempi espressi in secondi. Ogni battuta contiene inizio, fine, testo, indice della parola colorata, quota verticale facoltativa e colore. `align` accetta parole temporizzate o allineamento per caratteri. |

Aggiungendo un modulo JS direttamente sotto `cinema`, il compilatore lo rende disponibile come `cinema/nome`. Le risorse del corto si costruiscono localmente. Il file HTML usa una import map con moduli incorporati. Nessun caricamento da CDN durante la riproduzione.

## Origine dei materiali

- Rig, volto, pose, primitive e Three.js provengono dal repository di partenza. [Licenza Three.js](../vendor/LICENSE).
- Ottica e sottotitoli sono adattati dai sorgenti forniti di *La guerra del termostato*. Il font Lilita One proviene dallo stesso pacchetto, con [SIL OFL](Lilita-OFL.txt). La vecchia voce, il vecchio mix, la baita e i riferimenti pubblicitari sono esclusi.
- Musica, vocalizzi senza parole, versi ed effetti sono sintetizzati localmente. Le battute italiane sono scritte sullo schermo. L'anatroccolo è costruito nel progetto.
- Le 18 mappe in [assets/pbr](../assets/pbr) sono dati procedurali originali per il visualizzatore. Si rigenerano con `python ../tools/bake_surfaces.py`. L'eventuale workflow preesistente per ambientCG può sostituirle. Il corto usa materiali propri, indipendenti da quel workflow.

Per la diagnosi e i limiti vedi [ANALISI.md](ANALISI.md).
