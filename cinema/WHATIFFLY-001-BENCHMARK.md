# Whatiffly 001 · The Worst First Date

15 dicembre 2026 · Animation Studio V20 · [Riproduzione e controlli](WHATIFFLY-001.md)

| Misura | Esito | Dettagli |
|---|---|---|
| Produzione fino alla verifica V20 | 23 min 50 s | Dal primo controllo locale alle 09:32:50 CET alla verifica del master. Esclude report, confronto HTML a piena risoluzione e consegna. |
| Preflight finale | 9,50 s | Cinque pose a 360 px e ritorno alla prima posa. Verificate altre 13 pose dopo la correzione dei piedi. Durante lo sviluppo sono state esaminate anche due serie di 25 pose e una serie di 10. |
| Rendering | 875.64 s | Primo passaggio di 750 frame in 718.76 s. Correzione in 156.88 s con 171 nuovi frame e 579 immagini invariate riutilizzate. Media di 1.05 frame/s. |
| Compilazione HTML | 0.038 s | Build locale incorporata da produce.py. |
| Controllo della cache | 4.17 s | La codifica ha riutilizzato i 750 JPEG. Cache frames-1080-be2a1bc82f7f8a. |
| Codifica e test V20 | 38.02 s | H.264 CRF 16, 1080 × 1920, 30 fps costanti, yuv420p, BT.709. AAC 192 kb/s nominali, 48 kHz stereo. |
| Audio originale | 2,38 s | Sintesi locale e mix, esclusa la generazione delle voci. 1.200.000 campioni per canale, PCM 16 bit. |
| Livello integrato | -12.6 LUFS | Picco reale del master -2.4 dBTP. Mix WAV a −12,6 LUFS e −2,5 dBTP. |
| Allineamento WAV e AAC | 0 campioni | Scarti su sette finestre a 48 kHz [0, 0, 0, 0, 0, 0, 0]. Confronto tra il mix e la traccia decodificata. |
| Verifica video | 750 / 750 | Decodifica completa. Zero frame quasi neri e zero coppie consecutive a luminanza identica nel controllo ridotto a 108 × 192. |
| Player offline | 15 / 15 | Confronti JPEG identici a 1080 px sullo stesso browser. Avvio, pausa, durata, WAV incorporato e ricerca temporale verificati. Zero richieste esterne ed errori JavaScript. |
| Spazio per la sequenza | 364.19 MB | JPEG intermedi a piena risoluzione. Non consegnati e fuori dal repository. |

## Raddoppi verificati, fotogrammi da zero

| Personaggio | Frame | Tempo | Peso |
|---|---|---|---|
| Cliente | 43 | 1.433 s | 60 → 120 kg |
| Jake | 260 | 8.667 s | 60 → 120 kg |
| Jake | 359 | 11.967 s | 120 → 240 kg |
| Jake | 479 | 15.967 s | 240 → 480 kg |
| Mia | 631 | 21.033 s | 60 → 120 kg |

## Voci e costi effettivi

Due preventivi senza spesa e due generazioni autorizzate con eleven_v4, una take per voce. Liam (TX3LPaxmHKxFdv7VOQHJ) ha registrato narratore e Jake in 10,00 s per 196 crediti. Libby (ONj3VvKVfYlrWHLOjfGl) ha registrato Mia in 3,76 s per 66 crediti. Preventivo e costo riportato coincidono, 262 crediti e controvalore indicato di 0,0262 USD. Nessuna rigenerazione. La cifra in dollari è il valore comunicato dal servizio, non una conferma di addebito separato su carta.

## Regia e dialoghi

Il cliente porta la ciambella e il fumetto muto “I’m on a diet!”. La gamba fasciata compare fra 5,36 e 5,98 s e torna prima del crollo. La voce guida il montaggio in sette sezioni. La bocca segue il livello per fotogramma e una stima delle vocali dal testo. Non è un allineamento fonema per fonema. Le 35 parole inglesi sono divise in 13 sottotitoli. L’evidenziazione della singola parola è temporizzata all’interno della frase.

## Partitura e sonoro

Swing originale in re minore a 150 BPM, basso, pizzicati, ance, percussioni e campanelli. Timbro ricorrente ai cinque raddoppi, scricchiolii, frammenti, impatti, stoviglie e ambiente stereo. La voce supera il fondo di 9,7–16,7 dB RMS sulle sette sezioni prima del limitatore. Il fondo si attenua quasi completamente da 23,94 a 24,44 s. Rottura finale a 24,44 s, atterraggio a 24,82 s e taglio a 25 s.

## Controllo delle immagini

Il preflight ha portato a estendere il pavimento, lasciare più spazio agli indicatori e intervenire sulle palpebre. Un secondo controllo sul render a piena risoluzione ha rivelato che le scarpe penetravano nel pavimento. La correzione solleva i piedi in funzione della discesa della sedia in sei intervalli. Rigenerati tutti i frame di questi intervalli, riutilizzati gli altri dopo avere verificato che il codice e gli input restanti fossero invariati. Verifiche visive su campioni e test automatici sul flusso completo. Il controllo dei contatori intercetta le cifre effettivamente disegnate dal player ai cambi di stato. I dettagli delle sedie e del tavolo sono senza etichette. La leggibilità è stata valutata a formato ridotto. La posizione esatta dei comandi YouTube dipende dal dispositivo.

## Riutilizzo e nuovi asset

Riutilizzati V20, stage, lens, kit, font Lilita, materiali, geometria della ciambella, piattini, ombre, compilatore e pipeline master. Registrati whatiffly-jake-v1, whatiffly-mia-v1, whatiffly-chair-v1, whatiffly-trattoria-v1 e whatiffly-dinner-v1 in resource-extensions.js e ASSET-INDEX.md. Verifica superata in Universal Library e AI Production. Ripristinato localmente il modello Kenney richiesto dalla schermata iniziale.

## Ambiente e limiti

Codex, famiglia GPT-6. Linux, AMD EPYC 9V74, 9 processori logici visibili, Python 3.12.16, FFmpeg 7.1.6, Chrome Headless Shell 151.0.7922.34, ANGLE Vulkan su SwiftShader CPU con HDR. Usato CAE_BROWSER perché il launcher di sistema era incompleto. Sorgenti recuperati via connettore GitHub dopo errore TLS del clone. Livello di ragionamento e consumo settimanale prima e dopo non disponibili. Nessuna stima di token risparmiati.

## Confronto storico

Obiettivi indicativi di 10–15 minuti complessivi e 3–5 minuti per il rendering superati. Riferimenti del repository per il solo rendering di 750 fotogrammi a 1080 px, SOS Abissale 360 s, Fuga al sale 461,54 s, L’ultima ciambella 877,49 s. I carichi e le configurazioni differiscono. Musica, sviluppo, test e rendering si sono sovrapposti. La qualità artistica e la retention restano giudizi da verificare.

## Versione di revisione

Branch whatiffly/001-the-worst-first-date da 5634580, scena cca7a19, audio e verifiche 685110c, correzione appoggio 4744ab4. Nessuna variazione al motore. I file multimediali privati restano fuori da Git. Nessun aggiornamento della galleria o pubblicazione.

## File consegnati

| File | Dimensione | SHA-256 |
|---|---|---|
| Whatiffly-001-The-Worst-First-Date.mp4 | 31.4181 MB | 83ad63c72945d45d2b3739e2a9f9078d757882fab7ca10e1a7b2b2e25af912d2 |
| Whatiffly-001-The-Worst-First-Date.html | 7.6917 MB | 8252cf88577d5ae594ee745887582bb55c17e6a30da8239136b2ff10bc0f9b46 |
| Whatiffly-001-The-Worst-First-Date.srt | 0.0006 MB | 3991f52c8781807bc0da8fd0b6a05ce23c5046cd41fa67dff9171821ea27de4b |

