# ExplainMyLabs walkthrough video

`explainmylabs-walkthrough.mp4` — ~64s screenshot tour with **Microsoft Jenny Neural** voice (via edge-tts).

Served at `/tutorial/explainmylabs-walkthrough.mp4`.

Voice is neural TTS (much more natural than macOS `say`), not a hired voice actor. To regenerate with another voice:

```bash
.venv-tts/bin/edge-tts --list-voices | rg Neural
# e.g. en-US-EmmaNeural, en-US-AriaNeural, en-GB-SoniaNeural
```
