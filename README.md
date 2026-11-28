# AUSCULT AI

A respiratory sound review research prototype built by
Tejas K S and Gokul Krishna S for Studio Hours, organised
by IEEE CS at PES University in collaboration with
OpenAI Student Collective.

🏆 Awarded second prize at Studio Hours.

## Live website

https://auscult-ai-lab.tawnypin.chatgpt.site/

## About the project

AUSCULT AI helps users review respiratory recordings,
explore model-suggested sound sections, and prepare a
selected audio passage with a question for clinician review.

## Features

- Audio examples, upload, and experimental microphone recording
- Waveform and spectrogram visualisation
- Browser-based respiratory sound classification
- Interactive audio passage replay
- Export of a listening note and selected audio
- Simple and Research interfaces

## Model and evaluation

The primary model uses spectral features and an RBF
support vector machine trained on the ICBHI 2017
Respiratory Sound Database.

Reported internal balanced accuracy: 60.7%, evaluated
on 1,698 breathing cycles from 26 held-out participants.

## Limitations

This is a research and educational prototype, not a
diagnostic tool. Clinical use and performance with
ordinary phone microphones have not been validated.

## Development

Built with assistance from OpenAI tools, including
ChatGPT and Codex, as part of the program.

## Repository status

This repository currently contains project documentation
and the live demo link. Source code is not included.

## Credits

- Tejas K S
- Gokul Krishna S
- ICBHI 2017 Respiratory Sound Database and its creators
