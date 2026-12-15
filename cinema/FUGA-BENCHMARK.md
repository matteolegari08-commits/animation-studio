# Fuga al sale · Benchmark di produzione

**Animation Studio V20 · 15 dicembre 2026**  
Il master verticale dura 25,000 s e contiene 750 fotogrammi a 1080 × 1920, 30 fps costanti. Le 16 inquadrature seguono Gino sulla sopraelevata. Il montaggio alterna primi piani, dettagli dei motori, campi a due e una ripresa dall'alto.

## Tempi misurati

| Passaggio | Durata | Risultato |
|---|---:|---|
| Preflight finale, larghezza 360 | 3,14 s | 5 PNG e ritorno al primo fotogramma |
| Altri campioni, larghezza 360 | 4,42 s | 23 PNG e controllo del salto temporale |
| Rendering completo | 461,54 s | 750 nuovi, 0 recuperati, 1,62 fotogrammi/s di calcolo |
| Preparazione HTML del master | 0,05 s | GLB, Three.js, codice, font e audio incorporati |
| Controllo della cache con produce.py | 2,75 s | 750 recuperati, 0 rigenerati |
| Codifica e validazione V20 | 31,60 s | H.264 CRF 16, AAC stereo a 48 kHz |
| Sintesi musicale e mix | 2,64 s | WAV stereo di 1.200.000 campioni per canale |
| Tempo trascorso | 18 min 14 s | Dalla prima verifica tecnica alla stesura del benchmark, inclusi sviluppo, test e rendering |

Alcune fasi si sono svolte in parallelo. La durata del rendering è quella della prima esecuzione di render.py. Il successivo passaggio produce.py ha riutilizzato i fotogrammi verificati. La cache si chiama `frames-1080-f47c98ca8157e0`.

**Ambiente.** Codex, famiglia GPT-6. Livello di ragionamento e consumo settimanale prima e dopo non disponibili. Nessuna stima dei token risparmiati. Linux, Python 3.12.16, CPU AMD EPYC 9V74, 9 processori logici visibili, Chrome Headless Shell 151.0.7922.34, ANGLE Vulkan su SwiftShader CPU, HDR attivo. I tempi dipendono dalla macchina e includono la concorrenza dei test.

## Audio e sottotitoli

- Una simulazione locale con voice.py, una stima ElevenLabs e **una richiesta di sintesi**. Due letture prodotte automaticamente, 20,24 e 21,28 s. Scelta la seconda. Il servizio ha indicato 293 crediti per lettura, 586 in totale. Nessuna rigenerazione.
- Nenneri – Dynamic Narrator & Character, voce italiana `EUB39iBkSWvtMTIGWmNE`, modello `eleven_v4`. 293 caratteri con indicazioni di recitazione. Otto sezioni montate sulle pause del parlato. Le 43 parole sono raggruppate in 17 sottotitoli. I tempi derivano dall'allineamento ElevenLabs con le traslazioni del montaggio.
- Partitura originale a 144 BPM. Basso, arpeggio, batteria e accordi sintetizzati. Motore, turbine, sirena, passaggi in stereo, battiti, impatti e granelli creati in locale. Nessuna chiamata audio aggiuntiva.
- Mix WAV a −14,8 LUFS integrati e −3,5 dBTP. Master AAC a −14,9 LUFS integrati e −3,6 dBTP. Scarto WAV/AAC misurato in campioni a 48 kHz nelle sette finestre di controllo di V20 — `[0, 0, 0, 0, 0, 0, 0]`.

## Risorse e prove

| ID | Impiego |
|---|---|
| `kenney-police-v1` | Modello GLB CC0 già in V20. Quattro ruote animate, fari, lampeggianti e scritte aggiunti nella scena. |
| `gino-turbo-v1` | Nuovo personaggio, guscio a spirale, turbine, sguardo e mimica. Variante con berretto per il poliziotto. |
| `salt-shaker-v1` | Nuovo personaggio con mascella mobile e 77 granelli animati. |
| `neon-viaduct-v1` | Nuova ambientazione con asfalto, luci riflesse, palazzi in parallasse e cielo procedurale. |

Le tre nuove risorse sono registrate in resource-extensions.js e ASSET-INDEX.md. Universal Library e Production hanno caricato tutte e quattro le risorse con esito “Pronto”. Il codice del motore è rimasto invariato. La branch è `cinema/fuga-al-sale`, creata da `d1f0817`. Il primo commit dei sorgenti è `ee37cf3`.

Il test dell'HTML da file locale ha bloccato HTTP e HTTPS, rilevando zero richieste esterne e zero errori. Il GLB è presente in scena con quattro ruote. Durata audio e video di 25 s, avvio e pausa verificati. Tredici fotogrammi a piena risoluzione coincidono byte per byte con i JPEG del render sullo stesso browser. Il salto a un tempo già visitato ha riprodotto lo stesso risultato. V20 ha decodificato 750 fotogrammi, con zero immagini quasi nere e zero coppie consecutive dalla luminanza identica nel test ridotto.

## Problemi risolti e limiti

Il comando Chromium di sistema puntava a un eseguibile assente. È stato usato Chrome Headless Shell compatibile con Playwright tramite CAE_BROWSER. I moduli necessari sono stati acquisiti con il connettore GitHub dopo un errore TLS del clone. Le prime prove hanno mostrato un guardrail in primo piano e testi sovrapposti ai volti. Sono stati corretti posizione della camera, traiettoria zenitale e quota dei testi. Una costante mancante durante la revisione è stata ripristinata prima del preflight finale.

Il confronto visivo con SOS Abissale è qualitativo. Il player WebGL usa 360 px di larghezza per impostazione predefinita e può saltare fotogrammi in tempo reale su macchine lente. Il master è a risoluzione piena. Per rigenerarlo senza acquistare nuova voce, seguire FUGA.md ed estrarre il mix dal file HTML. Audio a pagamento, credenziali e render restano fuori dal repository pubblico.

## File consegnati

| File | Dimensione | SHA-256 |
|---|---:|---|
| Fuga-al-sale.mp4 | 59,94 MB | `81529e0cf5d2566bb6bb9eaae20f58d51f96fe8303dd9964d752aebf26f4ae17` |
| Fuga-al-sale.html | 7,94 MB | `9c9408faa889daf3343bc7726d8f657b7c9363c91295945573b4250e95c39eb3` |
