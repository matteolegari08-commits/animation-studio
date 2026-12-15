# Diagnosi di Production 13

**Base verificata** · [e5716e9](https://github.com/matteolegari08-commits/animation-studio/tree/e5716e908cead1b1bb3c13f33bbd5cf124c6cfae) · 21 file versionati, compresi viewer, sorgenti, dipendenze, workflow e script di acquisizione. Il confronto usa l'MP4 allegato di 25,2 secondi, l'episodio e i moduli dell'archivio originale.

## Misure del 15 dicembre 2026

**Il tempo medio per campione è sceso del 14,45% in questa prova.** Sono state renderizzate direttamente le due scene 3D agli stessi 12 istanti, senza usare gli MP4. I soggetti, il set e la complessità delle inquadrature cambiano. La riduzione vale per i due film in prova. Per attribuirla al renderer servirebbe la stessa scena con le due implementazioni.

| Misura | La guerra del termostato | L’ultima ciambella |
| --- | ---: | ---: |
| Durata | 25,2 s | 25,0 s |
| Inquadrature | 15 | 15 |
| Media di 12 frame con lettura JPEG | 1,460 s | 1,249 s |
| Mediana | 1,464 s | 1,264 s |

Hardware del test dichiarato dal sistema AMD EPYC 9V74, 9 processori logici disponibili. Chromium 143.0.7499.0, SwiftShader e buffer HDR. FFmpeg 7.1.6. I due tempi qui sotto provengono dal lavoro completo, separato dal confronto sui campioni.

- Generazione ex novo dei 750 JPEG con avvio e chiusura del browser in **877,487 s**. Occupazione temporanea circa 422 MiB. Durante il render si sono sovrapposti lavoro sul codice e test.
- Codifica e validazione del master in **27,79 s**. Il file pesa 38.622.330 byte. H.264 BT.709, 1080 × 1920, 30 fps costanti, AAC stereo a 48 kHz. Livello integrato del file finale −15,4 LUFS, picco reale −1,3 dBFS.
- Dal primo rilevamento dell'ambiente al master validato sono trascorsi circa **24 min 46 s**. La misura esclude il confronto campionato e la consegna successivi. I 28 minuti del precedente lavoro sono una stima riferita dall'autore, senza strumentazione comune.
- Decodificati 750 frame. Nessuna coppia consecutiva con uguale luminanza ridotta a 108 × 192, nessuna media sotto 3/255. Lo scarto fra WAV e AAC è di 0 campioni nei sette segmenti controllati. Questo verifica la sincronizzazione del contenitore, non la fonetica.
- Il render completo ha usato il ciclo idle di 3 s. Nei sorgenti finali lo stesso periodo viene letto dalla durata della clip per permettere anche cicli di lunghezza diversa. Verificata l'identità binaria dei primi due JPEG 1080p dopo questa generalizzazione.
- SHA-256 del master consegnato `1890c9030f08234047908d4e61951979cf4e01b9db5d009863e597a8f47cd778`.

<details>
<summary>Tempi per singolo campione, in secondi</summary>

| Istante | Termostato | Ciambella |
| ---: | ---: | ---: |
| 1.0333 | 1.53539 | 1.27475 |
| 3.1333 | 1.46743 | 1.34508 |
| 5.2000 | 1.81947 | 1.32008 |
| 7.3000 | 1.61599 | 1.23447 |
| 9.3667 | 1.60340 | 1.37391 |
| 11.4667 | 1.47281 | 1.34748 |
| 13.5333 | 1.40087 | 1.25288 |
| 15.6333 | 1.46016 | 1.09092 |
| 17.7000 | 1.14585 | 1.00824 |
| 19.8000 | 1.32401 | 1.21683 |
| 21.8667 | 1.32568 | 1.22405 |
| 23.9667 | 1.34570 | 1.29615 |

</details>

## La differenza decisiva

Three.js e `core/kit.js` sono identici nei due progetti. Il riferimento usa un set costruito apposta, 15 inquadrature, due interpretazioni coordinate e una catena di rendering separata dall'anteprima. Nello Studio il pannello principale lega composizione, input, orologi, registrazione e gestione degli oggetti a un'unica pagina. La leva più utile è portare la regia per episodio sopra il rig più evoluto di Production 13.

| Area | Riscontro | Intervento e decisione |
| --- | --- | --- |
| Personaggi | `stickman` espone mani, testa, busto, abiti, scala e posa. Il volto riceve sguardo, battito, bocca e umore. `addExtra` assegna solo una posa iniziale. | Conservati modello, accessori, facce e formato v1. Ogni interprete del corto riceve la propria traccia. La posizione della ciambella guida entrambe le mani interne. |
| Movimento | Le sei clip sono cicliche o monouso. Le transizioni del viewer dipendono da orologi di riproduzione e lo stato della scena non include una coreografia a più attori. | `player.act` campiona una base e accetta sostituzioni per ogni canale. Curve, reazioni sfalsate, battiti, salto, ricaduta e vibrazioni sono valutabili anche fuori ordine. |
| Camera | Quattro preset e interpolazione di due viste nel viewer. Il riferimento usa traiettorie e fuoco per singolo taglio. | La nuova sequenza alterna macro, campi a due, reazioni e inserti. La camera interpola posizione e bersaglio, con focale, rollio e sfocatura per piano. |
| Geometrie | Le architetture usano soprattutto scatole a spigolo vivo. La vegetazione combina solidi semplici. Il terreno è un campo di altezze con una zona centrale piatta. | Conservare per bozzetti e fondali lontani. In primo piano usare profili torniti, bordi arrotondati, glassa con colature modellate, granella orientata, ceramica smaltata e tessuti. |
| Materiali | Nel commit base mancano tutte le mappe indicate da `pbrLibrary`. Su una copia locale, selezionando il legno sono mancate le tre immagini previste. Il fallback usa la stessa immagine per colore e rilievo. Il registro è inoltre importato con query di versione diverse da terreno e architettura. | Aggiunte 18 mappe procedurali locali da 512² per il viewer. Testate tutte e sei le famiglie via `makeMaterial`. Nel corto i materiali sono locali, generati durante la costruzione del set. Resta da uniformare il registro delle mappe personalizzate. |
| Luce | Il preset del viewer estende la camera d'ombra a 24 unità. A 1024 texel sono circa 23 mm per texel se un'unità è un metro. Il contatto a terra è un disco che segue solo il protagonista. | Nel master la camera d'ombra copre 5,5 unità a 1536 texel, circa 3,6 mm nella stessa convenzione. Key calda, rim fredda, riempimento, luci apparenti e contatti locali sono calibrati sul banco. |
| Ottica | Il viewer applica ACES al render diretto. Il corto di riferimento estrae le alte luci e legge il buffer di profondità. | Adattata l'ottica del riferimento con colore HDR se disponibile, bloom a soglia su due scale, vignettatura, curva tonale, lieve attenuazione dei bordi a fuoco e occlusione in spazio schermo. |
| Asset | L'import GLB richiede un loader remoto, e il catalogo predefinito fa riferimento a tre esempi. Lo snapshot non include i byte degli asset locali né i file audio. | Il corto incorpora moduli, font e mix. I modelli del banco sono fabbriche JS richiamabili e condividono geometrie. Nessun esempio GLB remoto è usato nel master. |
| Tempo e memoria | MediaRecorder cattura la velocità effettiva del browser. Meteo e anteprima usano aggiornamenti incrementali. La registrazione in tempo reale non garantisce 750 istanti distinti. | Per il master si sostituisce la cattura live con un passo fisso. Un browser, immagini su disco e processi sequenziali. Il cambio di colonna sonora non richiede un nuovo render. |
| Manutenzione | Il viewer contiene varie sezioni UI, assegnazioni di titolo successive e callback riassegnate. Il vecchio motore del film incorpora anche istanti di riscaldamento propri del termostato. | Il percorso di produzione esclude i pannelli, i vecchi automatismi narrativi, la meteo casuale e la dipendenza dalla voce registrata. Il viewer resta disponibile per preparare il cast. |

## Cosa resta da fare prima di pianificare 50 uscite al mese

1. **Contatti e recitazione.** Il rig può allungare gli arti oltre la portata nominale. Le prese sono calcolate a mano rispetto all'accessorio. Per altri corpi o accessori occorre rivedere le distanze. Mancano collisioni generali, vincoli anatomici rigidi e sincronizzazione fonetica.
2. **Rendering.** La profondità di campo campiona lo spazio schermo. Sono possibili aloni sui contorni e piccole scalettature sulle decorazioni sottili. Il bloom usa la luminosità e non una maschera per oggetto. Ombre e sfocatura sono calibrate sul set. La cioccolata ha una superficie animata con gocce balistiche, senza simulazione di fluidi.
3. **Memoria dello Studio.** Le mappe di una stessa famiglia possono essere richieste da materiali distinti. Le strutture costruiscono anche materiali inutilizzati. Il terreno sostituisce il materiale iniziale per alcune tipologie. La rimozione delle comparse dal viewer non libera esplicitamente le risorse specifiche del personaggio. Questi problemi restano nell'editor. Il renderer avvia un processo browser separato per episodio.
4. **Scalabilità creativa.** Libreria, luci, montaggio, rig e ambiente sono riutilizzabili. La scrittura di un episodio originale, i tempi comici e i vincoli sugli oggetti richiedono ancora regia. Un solo episodio non dimostra la cadenza mensile.
5. **Misure.** Il tempo di render comprende lettura dei pixel, JPEG, trasferimento e scrittura. Il confronto campionato misura solo la chiamata a `renderAt` con lettura JPEG. L'Intel N355 non è stato usato per il test. Il consumo percentuale del piano ChatGPT non è osservabile dal renderer.

## Ripetere il confronto

Dalla cartella `cinema`, con i sorgenti del riferimento estratti e l'anteprima già compilata, esegui il comando seguente adattando il primo percorso.

```sh
python compare.py "../../Film/index.html" "outputs/ciambella/preview.html"
```

Il test esegue entrambe le pagine nello stesso Chromium con SwiftShader, passa una volta per il riscaldamento delle due scene, poi alterna l'ordine di 12 coppie di istanti lungo i primi 25 secondi. Usa la stessa larghezza di 1080 e JPEG 0,98. Il file `comparison.json` contiene secondi, medie, mediane e variazione relativa. Le due scene hanno contenuti diversi. Il test non isola il costo di un singolo shader, dell'editor o del lavoro creativo.
