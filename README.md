# AUSCULT AI

A respiratory sound review research prototype by **Tejas K S and Gokul Krishna S**, built for Studio Hours, organised by IEEE CS at PES University in collaboration with OpenAI Student Collective. Awarded second prize at the event.

**[Open the live demo](https://auscult-ai-lab.tawnypin.chatgpt.site/)**

## What it does

Choose a research recording, upload audio, or try experimental microphone recording. Inspect its waveform and spectrogram, explore acoustic model estimates, replay a selected passage, and export the passage together with a listening note and a question for clinician review. Simple and Research views support different levels of detail.

Audio processing and inference run locally in the browser. OpenAI tools helped develop the project; ChatGPT is not used to diagnose recordings.

## Run locally

Serve this directory with a static HTTP server. For example, if Python is installed:

```sh
python -m http.server 3000
```

Open http://localhost:3000 in a current browser. Keep the server running while using the app. Opening index.html directly as a file will not reliably support module scripts, model fetching, and workers. Microphone access requires localhost or HTTPS and browser permission.

There is no build step or paid inference API required for the recovered browser application.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `style.css` | Interface and styling |
| `app.js` | UI behaviour, playback, visualisation, and exports |
| `audio.js`, `audio-v2.js` | Audio decoding, signal processing, feature extraction, and prediction |
| `inference-worker.js` | Model loading and inference in a browser worker |
| `handoff.js` | Listening-note and audio package generation |
| `v2-model.json`, `model.json` | Primary and exploratory model parameters |
| `v2-metrics.json`, `binary-metrics.json`, `metrics.json` | Published evaluation records |
| `samples.json`, `challenge.json`, `samples/` | Demonstration metadata and research audio excerpts |
| `sw.js` | Optional offline caching |

## Model and reported evaluation

The primary classifier uses 90 spectral features and an RBF support vector machine. The published internal evaluation reports **60.7% balanced accuracy**, **61.0% overall accuracy**, and **60.7% macro F1** on 1,698 breathing cycles from 26 participants held out of training. Training, validation, and test groups are separated by participant.

These are the original project's reported metrics, not a newly reproduced training experiment. The internal split was examined during development, so the results are exploratory. A displayed recording score, such as 76.2%, is not model accuracy or a probability of disease.

## Scope of this repository

This package was recovered from the publicly deployed website on 28 November 2026 because the original development workspace was unavailable. The recovered application scripts and model assets are preserved, with this README, attribution notes, and minimal JavaScript module metadata added. It is not the original Git history or a complete training/reproduction package. Original model-training scripts, the full dataset, and development environment were not recovered.

## Limitations

Research and education only. Sound classifications do not diagnose disease, establish health, or guide treatment. Clinical use and ordinary phone chest recordings have not been validated. Timeline windows are model estimates, not validated event boundaries. The four-category model and Kannada explanation templates remain exploratory.

## Credits and data

- Project: Tejas K S and Gokul Krishna S.
- Development assistance: OpenAI tools, including ChatGPT and Codex.
- Dataset: [ICBHI 2017 Respiratory Sound Database](https://bhichallenge.med.auth.gr/), obtained in the original project via vbookshelf's Kaggle mirror.
- Reference: Rocha BM et al. (2019), “An open access database for the evaluation of respiratory sound classification algorithms,” Physiological Measurement 40 035001.

See `DATA_ATTRIBUTION.md` for research excerpt provenance. No blanket software or dataset licence is asserted by this recovered package.
