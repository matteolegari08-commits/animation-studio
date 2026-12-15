"""Generate cached dialogue and a PCM soundtrack from an episode JSON. Explicit --generate authorizes API usage."""
import argparse, json, os, hashlib, subprocess, re
from pathlib import Path
C=Path(__file__).resolve().parent
def run(*args):
    subprocess.run(args,check=True)
def main():
    p=argparse.ArgumentParser()
    p.add_argument("spec",type=Path)
    p.add_argument("episode")
    p.add_argument("--generate",action="store_true")
    args=p.parse_args()
    if not re.fullmatch(r"[a-zA-Z0-9_-]+",args.episode): p.error("Invalid episode name")
    spec=json.loads(args.spec.read_text(encoding="utf-8-sig"))
    duration=float(spec["duration"])
    if not 1<=duration<=60: p.error("Invalid duration")
    lines=spec.get("dialogue",[])
    print("Dialogue characters:",sum(len(d["text"]) for d in lines))
    if not args.generate:
        print("Dry run. Add --generate to authorize voice generation.")
        return
    from elevenlabs import ElevenLabs
    client=ElevenLabs(api_key=os.environ["ELEVENLABS_API_KEY"])
    cache=C/"outputs"/"voice-cache"
    cache.mkdir(parents=True,exist_ok=True)
    inputs=[]; filters=[]; cues=[]
    for i,d in enumerate(lines):
        start,end=float(d["start"]),float(d["end"])
        if not 0<=start<end<=duration: raise ValueError("Invalid dialogue time")
        voice=d.get("voice_id") or spec.get("voices",{}).get(d["actor"])
        if not voice: raise ValueError("Missing voice ID for "+d["actor"])
        model=d.get("model_id","eleven_multilingual_v2")
        key=hashlib.sha256(json.dumps([voice,model,d["text"]],ensure_ascii=False).encode()).hexdigest()
        path=cache/(key+".mp3")
        if not path.exists():
            temp=path.with_suffix(".tmp")
            with temp.open("wb") as f:
                for chunk in client.text_to_speech.convert(voice_id=voice,text=d["text"],model_id=model,output_format="mp3_44100_128"): f.write(chunk)
            temp.replace(path)
        length=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(path)]))
        if length>end-start+.05: raise ValueError(f"Line {i+1} too long: {length:.2f}s; extend its slot or shorten text. Cached audio retained.")
        inputs+=["-i",str(path)]
        filters.append(f"[{i}:a]adelay={round(start*1000)}:all=1[a{i}]")
        cues.append([start,min(end,start+length),d["text"]])
    wav=C/"episodes"/(args.episode+".wav")
    if lines:
        filters.append("".join(f"[a{i}]" for i in range(len(lines)))+f"amix=inputs={len(lines)}:normalize=0,alimiter=limit=0.9,apad,atrim=duration={duration}[out]")
        run("ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","[out]","-ar","48000","-ac","2","-c:a","pcm_s16le",str(wav))
    else:
        run("ffmpeg","-y","-f","lavfi","-i","anullsrc=r=48000:cl=stereo","-t",str(duration),"-c:a","pcm_s16le",str(wav))
    (C/"outputs"/(args.episode+"-dialogue.json")).write_text(json.dumps(cues,ensure_ascii=False))
    print(wav)
if __name__=="__main__": main()
