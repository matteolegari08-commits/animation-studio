# Fase 5 — Blue Hour

Revisione locale del branch library/environments-v1, base 43b2980. Nessuna pubblicazione. Il file cinema/ensemble.js è nuovo. Il motore, i 297 modelli, le 43 clip, il rig e Character Studio restano quelli del progetto.

## Guida alla revisione

I nomi dei file di revisione indicano il pacchetto locale della Fase 5. Nel repository si trovano i sorgenti. Per una nuova produzione partire dalla configurazione JSON qui sotto e usare la galleria motions.html.

- Blue-Hour.mp4 è il corto muto di 16 secondi, 480 fotogrammi a 30 fps. Blue-Hour.html è la versione 3D autonoma. Aprila in un browser WebGL 2 e premi spazio o fai clic per avviare. Il player mostra una preview a 360 px di larghezza per impostazione predefinita.
- Confronti.html mostra A–E affiancati e sincronizzati. Il cursore ferma entrambe le versioni sullo stesso istante. A è la partenza e frenata, B il duello, C il parlato e il gesto, D il salto, E la fioriera. La versione prima usa il percorso di animazione tradizionale, disattivando motion e contacts. Telecamera, geometrie, tempi delle azioni e profili sono uguali all'interno di ogni coppia.
- Galleria.html conserva le 43 clip e aggiunge sei sequenze nel menu sotto le prove. Seleziona un passaggio, metti in pausa e alterna Prima e Dopo. La galleria lavora sul posto. L'ultima sequenza riusa Death01 al contrario per il recupero, perché manca una clip dedicata. Non è un'alzata acquisita.
- I file A.json–E.json si aprono con Importa scena JSON in Production. Gli HTML singoli hanno anche il pavimento e le luci di prova di street-scene.js. E.json usa arch-floor come supporto al posto del blocco scenografico.
- Il sorgente riutilizzabile del corto è cinema/episodes/blue-hour.js. Per esportarlo con il packer locale dalla cartella cinema usare build.pack(episode="blue-hour") e salvare la stringa HTML UTF-8 fuori dal repository. La scena usa due modelli Downtown ripetuti e 20 texture condivise. Il codice in street-scene.js aggiunge il marciapiede, le lampade, il fondale e la luce che segue il personaggio. Non è un episodio registrato.

## Configurazione per gli episodi

Esempio completo da importare in AI Production. Le coordinate sono espresse in unità di scena, i tempi in secondi, gli angoli in radianti.

~~~json
{
  "duration": 4,
  "motion": {"blend": 0.24, "feet": true, "sync": true},
  "assets": [{
    "id": "lead", "type": "stickman", "rotation": 1.57,
    "move": [[0,[ -0.8,0,0 ]],[3,[ 0.8,0,0 ]]],
    "actions": [
      {"at":0,"clip":"ual-idle-loop"},
      {"at":0.4,"clip":"ual-walk-loop","blend":0.25},
      {"at":2.7,"clip":"ual-idle-talking-loop","blend":0.3}
    ]
  }],
  "shots":[{"at":0,"eye":[[0,1.5,6.6]],"aim":[[0,1.3,0]],"fov":42,"blur":0}]
}
~~~

Il compilatore attiva ensemble quando è presente motion, un motion per personaggio o una lista contacts non vuota. Senza questi campi il comportamento rimane quello della Fase 4. Includere sempre una prima azione a 0 e ordinare per tempo. Attendere film.preload() prima di setup. Il profilo motion del singolo personaggio prevale su quello globale. Tutti gli Stickman della scena usano il nuovo campionamento quando ensemble è attivo.

- blend è la durata del raccordo in ingresso. Il default è 0,22 s. Il valore per azione prevale su quello globale. Zero significa taglio. I campioni di entrambe le clip avanzano durante il raccordo. Le posizioni usano interpolazione con easing, testa e torace usano quaternion e SLERP, le caviglie usano il percorso angolare breve. Le pose procedurali sono convertite alle articolazioni Stickman. Gli accessori e il viso non sono oggetto di un solver completo.
- loop, rate e offset regolano ripetizione, velocità e tempo iniziale. reverse riproduce una clip UAL all'indietro una volta. Per le azioni veloci gli esempi usano raccordi di 55–80 ms e tengono il picco di contatto fuori dalla transizione. Non c'è una misura delle forze.
- move conserva il controllo della traiettoria. turns contiene triple [inizio, angolo finale, durata]. sync adatta la fase al percorso sulle andature riconosciute. Con sync falso si mantiene il tempo della clip. feet abilita gli appoggi su terreno piano. Si può impostare feet falso su una singola azione. Non sono applicati vincoli di appoggio a salto, caduta, capriola e nuoto.
- guard contiene intervalli [inizio,fine]. contacts riceve eventi come {"actor":"r","target":"b","at":0.8,"hand":1}. La mano vale 0 o 1 secondo l'ordine del rig. dodge attiva lo scarto del bersaglio. Un evento con point al posto di target raggiunge un punto mondiale, con permanenza hold. Gli eventi sono riferimenti coreografici e non selezionano da soli le clip. B.json ed E.json sono gli esempi completi.

## Prove e misure

Ambiente locale Edge headless, WebGL ANGLE Intel Direct3D 11. Nessuna nuova dipendenza. Il test del browser usa Playwright Node già installato. Le pagine dei pannelli sono state servite intercettando le richieste localhost con file locali, le anteprime autonome sono state aperte da file col browser offline.

### Scivolamento A

Sulle stesse traiettorie e alle stesse scale ho campionato a 60 Hz le distanze orizzontali della caviglia nel mondo. Ho usato per tutte e tre le varianti le finestre identificate dal rilevatore sincronizzato, 153 intervalli complessivi, 2,55 secondi-piede. Il confronto non è un'etichettatura manuale indipendente degli appoggi.

| Variante | Distanza cumulata | Unità per secondo-piede |
|---|---:|---:|
| Taglio, tempo originale | 4,8415 | 1,8986 |
| Blending e sincronizzazione | 1,3396 | 0,5253 |
| Anche blocco del piede | 1,0589 | 0,4153 |

Riduzione osservata del 78,1% rispetto al controllo su A e del 21,0% rispetto alla variante già sincronizzata. Il dato misura il movimento della caviglia in quelle finestre, non la penetrazione della suola. Il blocco usa una soglia di altezza, un punto centrale, un rilascio progressivo, correzione massima di 0,27 unità e abbassamento del bacino fino a 0,075. Non risolve il contatto su terreno irregolare o scale.

### Continuità e interazioni

Spostamento medio in unità locali di polsi e caviglie dal frame precedente a quello di ingresso a 30 fps. È una misura puntuale, non della fluidità lungo tutta la clip. I passaggi isolati usano raccordi di 0,24 s, 0,08 s sui picchi rapidi e 0,72 s sul ritorno dalla caduta. Il ritorno diretto in tabella è un test di stress distinto dal recupero inverso in galleria.

| Passaggio | Prima | Dopo |
|---|---:|---:|
| Riposo → cammino | 0,2234 | 0,0017 |
| Cammino → corsa | 0,6465 | 0,0406 |
| Corsa → arresto | 0,4358 | 0,1415 |
| Cammino → parlato | 0,3998 | 0,0406 |
| Corsa → pugno | 0,5162 | 0,1415 |
| Pugno → reazione | 0,3319 | 0,0000 |
| Caduta → riposo | 0,9133 | 0,0000 |

Sul rig effettivo le distanze mano-marcatore in B a 0,80 e 2,35 s sono inferiori a 0,000001 unità, mentre a 1,55 s la schivata lascia 0,5483 unità. In E a 2,26 s la distanza dal punto impostato è inferiore a 0,000001. La precisione ai marcatori non garantisce assenza di intersezioni fra mesh. La correzione del braccio può estenderne la lunghezza se il bersaglio è lontano. Non c'è gestione fisica di collisioni, presa o trasferimento dell'oggetto. Scegliere distanze e tempi adeguati al profilo, soprattutto con teste grandi e scale diverse.

### Rendering e regressioni

| Media in ms per fotogramma, 360 × 640 | Prima | Dopo |
|---|---:|---:|
| A, lettura completa | 28,28 | 25,91 |
| B, lettura completa | 49,43 | 39,31 |
| C, lettura completa | 25,93 | 25,78 |
| D, lettura completa | 26,585 | 24,44 |
| E, lettura completa | 25,66 | 27,48 |
| Media con lettura GPU | 31,18 | 28,58 |
| Media chiamate renderAt senza lettura esplicita | 2,975 | 4,075 |

20 tempi equidistanti per variante e scena, stessi input e risoluzione. La prova con getImageData ha 4 frame di riscaldamento, dopo poi prima. La prova senza lettura esplicita ha ordine inverso e segue i test di determinismo. Un solo ciclo per condizione, costi asincroni e carico macchina variabili. I valori non dimostrano un'accelerazione generale. Dati grezzi in benchmark.json, readback.json e metrics.json.

- 50 confronti PNG identici per i cinque microtest nelle due modalità. Cinque istanti per variante, riletti nell'ordine degli indici 3, 0, 4, 2, 1. Zero errori pagina e zero richieste HTTP esterne nel test di lettura dei dieci HTML. I cinque confronti affiancati e i sei selettori della galleria sono stati aperti in modalità offline.
- Character Studio ha prodotto 12 immagini distinte con le sei azioni originali a 0,13 e 0,48 s. Sorgenti del rig e animazioni legacy invariati. Nessun confronto pixel per pixel di tutti gli episodi storici. Production ha importato i cinque JSON con stato Pronto.
- 297 GLB verificati per intestazione, dimensione e unicità ID. 43 clip verificate per conteggio e lunghezza dei campioni. Nessuna modifica agli archivi.
- Preflight iniziale e correzioni a 360 px su 17 istanti. Rivisti taglio del secondo personaggio, sovrapposizioni e bordo strada. La lettura visiva dei contatti è più chiara nelle viste laterali. Restano possibili sovrapposizioni, in particolare nelle inquadrature oblique.
- Test H.264 su sei frame a piena risoluzione in 2,48 s. Un solo master, 480 frame generati, zero riutilizzati. Rendering e codifica WebCodecs in 42,45 s, esclusi avvio, trasferimento e mux. Contenitore MP4 locale senza audio. Controllati timestamp dei campioni, durata e dimensioni nel lettore e sette fotogrammi decodificati. Nessuna verifica fotogramma per fotogramma su altri browser.

## Consolidamento

Sul percorso offline, a 360 × 640, ho confrontato i PNG a 0%, 24%, 57% e 91% della durata con la versione del compilatore in 43b2980. Ciambella, SOS, library-demo, glb-test e whatiffly001 hanno dato 20 confronti identici su 20. La rilettura fuori sequenza degli stessi quattro istanti ha prodotto PNG identici anche su Blue Hour. Prova rappresentativa, non esaustiva. Cinema Studio ha aperto Ciambella e importato il modulo Blue Hour, senza aggiungere il corto alla galleria.

## File del progetto

- cinema/ensemble.js, nuovo modulo di movimento e coreografia.
- cinema/episode-api.js, attivazione opzionale.
- cinema/motions.html, selettori in galleria.
- cinema/production.html e cinema/studio.html, mappe dei moduli.
- cinema/street-scene.js e cinema/episodes/blue-hour.js, scena riutilizzabile.
- cinema/MOTION.md, questa guida.

Consolidamento di cache e guide anche nei pannelli di navigazione, in START-HERE.md, ASSET-INDEX.md, UAL.md e nelle tre skill di progetto.

Gli HTML autonomi, il master, i file di prova e i dati di benchmark sono consegnati fuori dal repository.
