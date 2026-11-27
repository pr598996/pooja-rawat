# CineBridge

**Your movie. Your language. Your headphones.**

CineBridge is a project idea for helping people understand movies that do not have a dub in their language. The goal is to turn spoken movie dialogue into a translated voice that can be heard through earbuds, headphones, or speakers.

## What this version does

This is a small browser demo. It lets you choose a listening language and an output preference, then plays one sample translated line using your browser's built-in voice, when available. It does **not** connect to a movie, capture its audio, or translate dialogue live yet.

## Try it

Open `index.html` in a modern browser and select a language. Choose earbuds, headphones, or speakers, then press **Play sample translation**. Sample audio uses your device's default browser audio output. Set your desired device as the computer's default output first.

## The idea

1. A viewer starts a movie in its original language.
2. CineBridge listens to audio the viewer chooses to share.
3. Speech recognition turns dialogue into text.
4. A translation service converts the dialogue to the viewer's chosen language.
5. Speech generation plays the translated voice through the viewer's selected audio output.

## Future work

- Add a permission-based way to receive audio from a movie tab or local media file.
- Add speech recognition, translation, and voice generation.
- Reduce the delay between the original dialogue and translated voice.
- Add voice, volume, and subtitle controls.
- Explore device output selection where browsers and operating systems support it.
- Show clear indicators when audio is being processed and provide a stop control.

Live translation would need speech, translation, and voice services. It should only process audio the viewer is allowed to use, explain what is being sent to those services, and let the viewer stop processing at any time.
