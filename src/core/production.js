export async function createAudio(files=[]){
 const context=new AudioContext(),destination=context.createMediaStreamDestination(),tracks=[];
 try{for(const f of files){const buffer=await context.decodeAudioData(await f.file.arrayBuffer());tracks.push({...f,buffer})}}catch(e){await context.close();throw e}
 let sources=[],start=0,analyser=context.createAnalyser();analyser.fftSize=256;const data=new Uint8Array(analyser.fftSize);
 analyser.connect(destination);analyser.connect(context.destination);
 return {stream:destination.stream,async play(){await context.resume();start=context.currentTime;for(const t of tracks){const s=context.createBufferSource(),g=context.createGain();s.buffer=t.buffer;g.gain.value=t.gain??1;s.connect(g);if(t.dialogue)g.connect(analyser);else{g.connect(destination);g.connect(context.destination)}s.start(start+Math.max(0,t.offset??0));sources.push(s)}},voice(){analyser.getByteTimeDomainData(data);return Math.min(1,Math.sqrt(data.reduce((s,x)=>s+((x-128)/128)**2,0)/data.length)*5)},async close(){for(const s of sources)try{s.stop()}catch{}await context.close()}};
}
export function recordCanvas(canvas,audio,fps=30){
 const stream=canvas.captureStream(fps);for(const t of audio?.stream.getAudioTracks()??[])stream.addTrack(t);
 const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));
 const recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:8000000}:{}),chunks=[];
 const done=new Promise((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=e=>reject(e.error);recorder.onstop=()=>{stream.getVideoTracks().forEach(t=>t.stop());resolve(new Blob(chunks,{type:recorder.mimeType}))}});
 return {start(){recorder.start(250)},stop(){if(recorder.state!=='inactive')recorder.stop();return done}};
}
export function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
