# Universal Animation Library — rapporto di revisione

Base Git b02fe29, branch library/environments-v1. Modifiche locali della Fase 4.

## Uso

1. Apri Galleria-UAL.html nel browser oppure Animazioni UAL dalla Library servita in locale.
2. Scegli Classico, Felpa o Giacca. Per usare i tuoi personaggi esporta il backup JSON v1 da Character Studio e seleziona Apri personaggi. Il file rimane nel browser. La galleria non legge né riscrive il salvataggio di Character Studio.
3. Prova le sei scorciatoie o cerca una clip per ID. Trascina il cursore temporale per fermarti su una posa. Il comando Ripeti consente di rivedere anche un'azione singola.
4. Esporta scena JSON e importala in Production. Le azioni singole si arrestano sull'ultimo campione. Il compilatore richiede una durata di almeno un secondo. La scena esportata usa una camera Cinema, diversa da quella della galleria.
5. Le sei pagine HTML di prova sono autonome. Si avviano automaticamente. Usa spazio o un clic sul fotogramma per mettere in pausa.

## Fonte e catalogo

[Quaternius · Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html), edizione Standard, CC0 1.0. Licenza conservata in UAL-LICENSE.txt. CRC dello ZIP verificato. Le due varianti hanno gli stessi 43 nomi, inclusa A_TPose. Sono 19 cicli e 24 altre voci, non 86 animazioni distinte.

| File | SHA-256 locale |
|---|---|
| Archivio originale | cc73fc4e495b82958207316596317a3f40b9fa38065bde1027937452da537724 |
| UAL1_Standard.glb | 69591853d817488edaa8fd9bf8fc1d821eaeaf789f8627b3cd23b41c4ed67997 |
| UAL1_Standard_RM.glb | be684571ed655a1b892c2c07e6e2aeca053b606c442d34004adaf1d944090d01 |

Gli hash identificano i file locali. Non costituiscono una firma del produttore.

I 297 asset restano in cinema/imported.js. Il catalogo separato cinema/ual-data.js contiene 2.029 campioni derivati dal GLB senza root motion. Nessun manichino importato. I movimenti di traslazione nella scena restano sotto il controllo di posizione e move. Il passo sul posto non sincronizza automaticamente la velocità di avanzamento.

## Trasferimento del movimento

Ho composto le trasformazioni locali del rig sorgente in ordine gerarchico a 30 fps. Ogni campione contiene 17 vettori XYZ. L'ordine è bacino, spalla-gomito-polso per i due lati, ginocchio-caviglia-avampiede per i due lati, assi X e Y di testa e torace rispetto alla T-pose. Componenti Int16 little-endian con fattore 10.000, codificate in Base64. Il runtime interpola i campioni e ricostruisce le rotazioni con basi ortonormali. Per i cicli usa il primo campione alla chiusura.

cinema/ual.js adatta spalle e braccia allo stile. src/actors/stickman.js accetta articolazioni opzionali per il percorso UAL. Le pose tradizionali mantengono la cinematica inversa esistente. Lo stato dipende dal tempo locale dell'azione. Espressioni, voce e battito delle palpebre rimangono procedurali. Il parlato delle prove è simulato senza audio.

In cinema/episode-api.js una scena può usare ad esempio:

~~~json
{"id":"actor","type":"stickman","style":{"hat":false,"top":"hoodie"},"actions":[{"at":0,"clip":"ual-walk-loop"},{"at":4,"clip":"ual-interact"}]}
~~~

Prima di setup occorre attendere film.preload(). Production e il player offline lo fanno già. L'ID deve appartenere al catalogo e l'asset deve essere stickman. Nei moduli personalizzati usare motionPose da cinema/ual con rig.pose. I vecchi nomi di azione restano validi. Senza motion o contacts le azioni mantengono i tagli diretti della Fase 4. Per raccordi progressivi opzionali, appoggi e interazioni consulta [MOTION.md](MOTION.md).

## Limiti per la supervisione

- Compatibilità verificata sul rig procedurale Stickman. Non è un sistema generale per scheletri GLB arbitrari. Le dita e il movimento indipendente dei polsi non hanno una corrispondenza completa nel rig di destinazione.
- Gli stili di prova sono configurazioni del personaggio esistente. Nessun archivio privato di personaggi era presente nel repository. Verificare proporzioni estreme, capelli voluminosi, vestiti e contatti mano-viso prima della produzione.
- Caduta, rotolamento e pose raccolte usano una correzione di altezza per la testa. Sono possibili scivolamenti degli appoggi. Nuoto, guida, seduta e interazioni richiedono un ambiente e oggetti da allestire separatamente.
- Gli esempi non includono audio, simulazioni fisiche o rendering master. Le prove sono locali in Edge headless. Non sono workflow GitHub Actions. Il confronto visivo non misura statisticamente la naturalezza.
- Il packer esistente include i moduli JS di Cinema anche per scene senza UAL. Il file dati occupa circa 281 kB prima della codifica del pacchetto. Nessuna nuova dipendenza.

## Esiti del collaudo locale

| Prova | Risultato |
|---|---|
| Character Studio, confronto con il rig originale b02fe29 | 12 su 12 canvas identici per idle, walk, run, jump, gesture, talk a 0,13 e 0,48 s |
| Galleria senza rete | 43 voci, ricerca, rotazione, cursore, importazione di un profilo v1 di prova ed esportazione JSON |
| Articolazioni | 43 clip × 3 stili, 6.087 pose con matrici finite per testa, petto e mani |
| Production | Scena ual-dance-loop importata e stato Pronto |
| Sei HTML autonomi a 360 × 640 | 5 fotogrammi distinti per clip, 30 confronti PNG identici dopo accesso fuori sequenza |
| Ispezione visiva | 43 pose a metà clip sul profilo Felpa e 30 fotogrammi sui sei microtest |
| Catalogo modelli | 297 voci, file e ID invariati |

I campioni dei sei HTML sono stati catturati a 0, 0,17, 0,35, 0,52 e 0,71 secondi. Il secondo passaggio ha richiesto gli indici 4, 2, 0, 3, 1. I confronti sono sullo stesso browser. Le 6.087 pose sono controlli numerici e non altrettante immagini convalidate. Le prove non garantiscono l'assenza di collisioni in ogni combinazione.

Le righe di poses.png seguono l'ordine camminata, corsa, danza, passo basso, parlato e interazione. I file ual-*.html e i rispettivi JSON sono esempi indipendenti. La tavola catalogo.png segue l'ordine dell'indice, sei colonne per riga.

## Indice delle clip

| ID | Nome originale | Durata in secondi | Ciclo |
|---|---|---:|---|
| ual-a-tpose | A_TPose | 2.500 | no |
| ual-crouch-fwd-loop | Crouch_Fwd_Loop | 2.000 | sì |
| ual-crouch-idle-loop | Crouch_Idle_Loop | 2.933 | sì |
| ual-dance-loop | Dance_Loop | 1.000 | sì |
| ual-death01 | Death01 | 2.400 | no |
| ual-driving-loop | Driving_Loop | 1.667 | sì |
| ual-fixing-kneeling | Fixing_Kneeling | 5.200 | no |
| ual-hit-chest | Hit_Chest | 0.333 | no |
| ual-hit-head | Hit_Head | 0.433 | no |
| ual-idle-loop | Idle_Loop | 2.500 | sì |
| ual-idle-talking-loop | Idle_Talking_Loop | 2.933 | sì |
| ual-idle-torch-loop | Idle_Torch_Loop | 1.267 | sì |
| ual-interact | Interact | 2.000 | no |
| ual-jog-fwd-loop | Jog_Fwd_Loop | 0.933 | sì |
| ual-jump-land | Jump_Land | 1.267 | no |
| ual-jump-loop | Jump_Loop | 2.500 | sì |
| ual-jump-start | Jump_Start | 1.333 | no |
| ual-pickup-table | PickUp_Table | 0.833 | no |
| ual-pistol-aim-down | Pistol_Aim_Down | 0.167 | no |
| ual-pistol-aim-neutral | Pistol_Aim_Neutral | 0.167 | no |
| ual-pistol-aim-up | Pistol_Aim_Up | 0.167 | no |
| ual-pistol-idle-loop | Pistol_Idle_Loop | 1.667 | sì |
| ual-pistol-reload | Pistol_Reload | 1.667 | no |
| ual-pistol-shoot | Pistol_Shoot | 0.633 | no |
| ual-punch-cross | Punch_Cross | 1.000 | no |
| ual-punch-jab | Punch_Jab | 0.867 | no |
| ual-push-loop | Push_Loop | 2.667 | sì |
| ual-roll | Roll | 1.467 | no |
| ual-sitting-enter | Sitting_Enter | 1.300 | no |
| ual-sitting-exit | Sitting_Exit | 1.033 | no |
| ual-sitting-idle-loop | Sitting_Idle_Loop | 1.667 | sì |
| ual-sitting-talking-loop | Sitting_Talking_Loop | 2.933 | sì |
| ual-spell-simple-enter | Spell_Simple_Enter | 0.533 | no |
| ual-spell-simple-exit | Spell_Simple_Exit | 0.433 | no |
| ual-spell-simple-idle-loop | Spell_Simple_Idle_Loop | 2.100 | sì |
| ual-spell-simple-shoot | Spell_Simple_Shoot | 0.500 | no |
| ual-sprint-loop | Sprint_Loop | 0.667 | sì |
| ual-swim-fwd-loop | Swim_Fwd_Loop | 1.333 | sì |
| ual-swim-idle-loop | Swim_Idle_Loop | 3.333 | sì |
| ual-sword-attack | Sword_Attack | 1.533 | no |
| ual-sword-idle | Sword_Idle | 1.667 | no |
| ual-walk-formal-loop | Walk_Formal_Loop | 1.333 | sì |
| ual-walk-loop | Walk_Loop | 1.333 | sì |
