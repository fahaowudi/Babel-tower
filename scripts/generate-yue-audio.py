"""
Generate Cantonese audio files using Microsoft Edge TTS.
Run: python scripts/generate-yue-audio.py
"""
import asyncio
import json
import os
import sys

VOICE = "zh-HK-HiuGaaiNeural"
RATE = "-5%"  # slightly slower for clarity

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data", "languages", "yue")
AUDIO_DIR = os.path.join(ROOT, "public", "audio", "yue")
os.makedirs(AUDIO_DIR, exist_ok=True)

async def generate(text: str, out_path: str) -> bool:
    if os.path.exists(out_path):
        return True
    try:
        c = __import__("edge_tts").Communicate(text, VOICE, rate=RATE)
        await c.save(out_path)
        return True
    except Exception as e:
        print(f"  FAIL: {out_path} — {e}", file=sys.stderr)
        return False

async def main():
    # Load data
    with open(os.path.join(DATA_DIR, "words.json"), encoding="utf-8") as f:
        words = json.load(f)
    with open(os.path.join(DATA_DIR, "sentences.json"), encoding="utf-8") as f:
        sentences = json.load(f)

    tasks = []

    # Words — use writtenForms[0].text
    for w in words:
        text = w["writtenForms"][0]["text"]
        out = os.path.join(AUDIO_DIR, f"{w['id']}.mp3")
        tasks.append((text, out, f"word {w['id']}"))

    # Sentences — use translations.yue
    for s in sentences:
        text = s["translations"]["yue"]
        out = os.path.join(AUDIO_DIR, f"{s['id']}.mp3")
        tasks.append((text, out, f"sentence {s['id']}"))

    print(f"Generating {len(tasks)} audio files...")
    ok = 0
    for text, out, label in tasks:
        if await generate(text, out):
            ok += 1
        else:
            print(f"  Failed: {label}")

    print(f"Done: {ok}/{len(tasks)} files generated in {AUDIO_DIR}")

if __name__ == "__main__":
    asyncio.run(main())
