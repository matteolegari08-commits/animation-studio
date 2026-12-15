# Diagnosi di Production 13

**Base verificata** · [e5716e9](https://github.com/matteolegari08-commits/animation-studio/tree/e5716e908cead1b1bb3c13f33bbd5cf124c6cfae) · 21 file versionati, compresi viewer, sorgenti, dipendenze, workflow e script di acquisizione. Il confronto usa l'MP4 allegato di 25,2 secondi, l'episodio e i moduli dell'archivio originale.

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
