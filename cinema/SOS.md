# SOS abissale

Pip intercetta un SOS a tremila metri di profondità. Cortometraggio verticale originale per Animation Studio V18, 25 secondi, 750 fotogrammi e 16 inquadrature. Il film è in `episodes/sos.js`.

## Riproduzione

Apri l'HTML consegnato in Chrome o Edge con WebGL 2. Clic sul video o barra spaziatrice per partire e mettere in pausa. L'audio governa il tempo e il browser può saltare fotogrammi. Il master MP4 è l'edizione a cadenza fissa. Per una verifica leggera di una posa, aggiungi `?w=270&t=18.4` all'indirizzo dell'HTML.

## Rigenerazione senza altri crediti

Esegui i comandi da `cinema`, con Python, FFmpeg e FFprobe disponibili. Adatta il percorso del file MP3 originale inviato separatamente. La traccia a pagamento, il WAV, i render e le credenziali restano fuori da Git. Nessun comando richiede di contattare ElevenLabs.

```sh
python -m pip install -r requirements.txt
python -m playwright install chromium --only-shell
python sos_mix.py "/percorso/SOS-Nenneri.mp3"
python render.py --episode sos --width 360 --preflight
python produce.py sos --width 1080
```

Controlla i cinque PNG in `proof` prima dell'ultimo comando. Se Chromium è già installato puoi impostare `CAE_BROWSER` con il percorso dell'eseguibile. Per la sola anteprima dopo il mix usa `python produce.py sos --only-html`. I risultati sono in `outputs/sos`. Il master verifica i fotogrammi decodificati e lo scarto fra audio AAC e WAV. Per cambiare soltanto il suono rigenera il mix e ripeti il comando di produzione con la stessa cache.

## Montaggio

- La registrazione di Nenneri, ID `EUB39iBkSWvtMTIGWmNE`, dura 21,84 secondi. Il mix verifica la sua impronta prima di applicare i tagli. Una registrazione diversa richiede un nuovo allineamento.
- I segmenti della voce iniziano agli istanti originali 0, 6,46, 16,19 e 17,45 secondi con scarti cumulativi di 0,10, 0,60, 1,15 e 2,95 secondi. Le pause lasciano spazio al segnale e alla fuga. Nessun cambio di velocità o intonazione.
- Le battute in `cues` derivano dai tempi delle parole. Il primo SOS pronunciato è abbreviato sullo schermo. Le note dei segnali iniziano insieme ai lampi. Musica, elica, bolle, impatto e passaggi in acqua sono sintetizzati in `sos_mix.py`.
- `compileEpisode` crea il fondale e i gruppi di coralli. Il software di regia usa `beat`, traiettorie di camera, ottica e sottotitoli del motore. Le pose di Pip e del pesce sono specifiche per i due personaggi.

## Risorse riutilizzabili

I quattro modelli in `abyss.js` sono registrati in `resource-extensions.js` e disponibili nei pannelli Universal Library e AI Production. Le coordinate locali guardano verso +Z. Con `createResource` puoi impostare posizione, rotazione e scala. I campi di espressione sono normalizzati da 0 a 1, lo sguardo varia fra −1 e 1 e la rotazione dell'elica è in radianti.

| ID | Controlli |
| --- | --- |
| `probe-pip-v1` | `color`, `seed` e `tick(t,{blink,look,up,alarm,spin,bank})` |
| `angler-v1` | `color`, `seed` e `tick(t,{open,blink,wink,look,bite})` |
| `lure-v1` | `color` e `tick(t,power)` per variare emissione e alone |
| `reef-v1` | `seed` e `color` per roccia, spugne e ramificazioni |

```js
import {createResource} from 'cinema/library';
const pip = createResource(scene, 'probe-pip-v1', {color: 0xffac0c});
const update = t => pip.tick(t, {look: Math.sin(t * 3), alarm: 0.6});
```

La scena, le texture procedurali e la musica sono originali. Three.js e Lilita One mantengono le licenze già incluse nel pacchetto del motore.
