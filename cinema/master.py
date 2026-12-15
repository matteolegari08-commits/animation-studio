"""Encode a verified vertical image sequence and check every decoded frame."""

import json, subprocess as sp
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy import signal
from render import check_frame


def command(*args):
    return sp.check_output(["ffmpeg", "-nostdin", "-v", "error", *map(str, args)])


def validate(movie, audio, count, width):
    result = json.loads(
        sp.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "stream=codec_name,width,height,avg_frame_rate,duration,nb_frames,sample_rate,channels,pix_fmt,color_space",
                "-of",
                "json",
                str(movie),
            ]
        )
    )
    video, sound = result["streams"]
    height = round(width * 16 / 9)
    if (
        video["codec_name"],
        video["width"],
        video["height"],
        video["avg_frame_rate"],
        int(video["nb_frames"]),
        video["pix_fmt"],
    ) != ("h264", width, height, "30/1", count, "yuv420p"):
        raise ValueError(video)
    if (
        sound["codec_name"] != "aac"
        or int(sound["sample_rate"]) != 48000
        or sound["channels"] != 2
    ):
        raise ValueError(sound)
    if any(abs(float(t["duration"]) - count / 30) > 0.01 for t in (video, sound)):
        raise ValueError("Duration mismatch")
    frames = np.frombuffer(
        command(
            "-xerror",
            "-i",
            movie,
            "-map",
            "0:v:0",
            "-vf",
            "scale=108:192",
            "-pix_fmt",
            "gray",
            "-f",
            "rawvideo",
            "-",
        ),
        np.uint8,
    ).reshape((-1, 192, 108))
    if len(frames) != count:
        raise ValueError("Decode incomplete")
    delta = np.abs(np.diff(frames.astype(np.int16), axis=0)).mean(axis=(1, 2))
    result["adjacent_identical_luma"] = (np.where(delta == 0)[0] + 1).tolist()
    result["near_black"] = (np.where(frames.mean((1, 2)) < 3)[0]).tolist()
    result["decoded_frames"] = len(frames)
    result["audio_lags_samples"] = []

    def samples(src):
        return np.frombuffer(
            command(
                "-xerror",
                "-i",
                src,
                "-map",
                "0:a:0",
                "-ar",
                48000,
                "-ac",
                1,
                "-f",
                "f32le",
                "-",
            ),
            "<f4",
        )

    decoded = samples(movie)
    reference = samples(audio)
    for start in range(0, len(reference), 48000 * 4):
        a = decoded[start : start + 48000 * 4]
        b = reference[start : start + 48000 * 4]
        if len(b) < 2400 or np.max(abs(b)) < 0.001:
            continue
        if not len(a) or np.max(abs(a)) < 0.0001:
            raise ValueError("Silent AAC")
        lag = int(np.argmax(signal.correlate(a, b, method="fft")) - len(b) + 1)
        if abs(lag) >= 1600:
            raise ValueError("Audio shift of one frame or more")
        result["audio_lags_samples"].append(lag)
    return result


def master(folder, audio, movie, count, width=1080):
    if width % 18:
        raise ValueError("Use a multiple of 18 for an exact 9:16 H.264 image")
    sr, samples = wavfile.read(audio, mmap=True)
    if abs(len(samples) / sr - count / 30) > 0.001:
        raise ValueError("Match WAV length to the episode before encoding")
    for i in range(count):
        f = folder / f"{i:04d}.jpg"
        if not check_frame(f, width):
            raise ValueError(f"Bad or missing frame: {f}")
    movie = Path(movie)
    temp = movie.with_suffix(".tmp.mp4")
    command(
        "-y",
        "-xerror",
        "-framerate",
        30,
        "-i",
        folder / "%04d.jpg",
        "-i",
        audio,
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-t",
        f"{count/30:.9f}",
        "-vf",
        "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
        "-map_metadata",
        "-1",
        "-colorspace",
        "bt709",
        "-color_primaries",
        "bt709",
        "-color_trc",
        "bt709",
        "-c:v",
        "libx264",
        "-preset",
        "fast",
        "-crf",
        16,
        "-threads",
        4,
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-ac",
        2,
        "-ar",
        48000,
        "-movflags",
        "+faststart",
        temp,
    )
    report = validate(temp, audio, count, width)
    temp.replace(movie)
    print(json.dumps(report, indent=2))
    return report
