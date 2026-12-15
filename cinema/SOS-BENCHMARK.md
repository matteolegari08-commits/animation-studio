# SOS abissale • Benchmark Animation Studio V18

15 dicembre 2026 · [Sorgenti e riproduzione](SOS.md) · 16 inquadrature · 25 secondi

| Misura | Esito |
| --- | --- |
| Produzione fino alla verifica del master | 13 min 36 s |
| Rendering dei 750 fotogrammi | 360,00 s, pari a 0,48 s per fotogramma |
| Codifica e test del motore | 18,28 s |
| Formato | H.264, 1080 × 1920, 30 fps costanti, BT.709, AAC stereo a 48 kHz |
| Audio del master | -12,7 LUFS integrati, picco reale -2,3 dBTP |
| Fotogrammi decodificati | 750 su 750, 0 quasi neri, 0 duplicati consecutivi nella sequenza JPEG |
| Scarto massimo AAC rispetto al WAV | 0 campioni su finestre di quattro secondi |
| Spazio occupato | 304,13 MB di JPEG e 33,21 MB di MP4 |
| Ambiente | Chromium 131.0.6778.0, SwiftShader su CPU, HDR attivo |

Il tempo totale parte dalla lettura di START-HERE e termina dopo i test sul master. Include sviluppo, voce, prove e rendering. La composizione audio e i controlli dell'anteprima si sono svolti durante il render. Sono esclusi la consegna e il salvataggio del report. I 750 JPEG sono nuovi, con zero recuperi iniziali dalla cache. Le revisioni del mix hanno richiesto zero fotogrammi aggiuntivi.

## Produzione e verifiche

- Riutilizzati il fondale collinare attraverso AI Production, Universal Library, primitive, regia, ottica, sottotitoli, compilatore offline e flusso WAV → AAC della V17. Un'unica generazione ElevenLabs con Nenneri, seguita da montaggio locale. Il video di riferimento è servito solo al confronto qualitativo.
- Nuove risorse registrate e provate in entrambi i pannelli del branch — `probe-pip-v1`, `angler-v1`, `lure-v1` e `reef-v1`. I movimenti di occhi, pinne, elica e mascelle sono controllabili. Correnti, bolle e raggi subacquei sono specifici dell'episodio.
- Il Chromium di sistema era incompleto. Risolto usando un eseguibile locale compatibile tramite `CAE_BROWSER`. Il preflight ha evidenziato una sovrapposizione fra scocca e visiera e un fondale verde. Corretti entrambi e rivista la traiettoria di uscita di Pip.
- Preflight finale a 360 px superato sulle cinque pose con ricerca temporale ripetibile. Verificate pose supplementari, riproduzione e pausa dell'HTML offline, corrispondenza del WAV incorporato e assenza di errori JavaScript. La fluidità dell'anteprima interattiva dipende dall'hardware.

## Prossimo confronto

Il riferimento ha 25 secondi e 750 fotogrammi. Mancano misure storiche confrontabili sul tempo di produzione e sul rendering nello stesso ambiente. Anche il consumo settimanale del piano prima e dopo è sconosciuto. Non si può quantificare il risparmio rispetto alla Ciambella. Per il prossimo episodio conviene misurare gli stessi tempi, provare l'accorpamento delle geometrie statiche dei coralli e confrontare CPU e GPU su dodici pose identiche prima di cambiare il renderer.

SHA-256 del master consegnato — `446458f5935435301d645e6aa9daedae195e7afb90181b8db5470a0ff6468c52`
