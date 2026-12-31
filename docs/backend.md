# Recognition and data

Proposed architecture, with implementation choices open. The first prototype works with a fake reader and local state. Adapt Basket Buddy's useful separation between recognition and UI, not its receipt logic.

## Proposed boundary

Camera preview → selected frame or photo → own server → configurable vision provider → validated structured candidates → user confirmation → catalogue. Keep AI server-side keys out of the browser. A provider adapter must allow fake, still-image and experimental live modes without changing the catalogue contract.

For the camera, explore phone web APIs first; native AVFoundation/CameraX remain options if actual devices reveal web limitations. No saved video is required. Keep the preview active only while the user has chosen to scan. Stop tracks, network jobs and polling on exit. Discard late results and prevent duplicate writes.

## Privacy

Home imagery and catalogue contents are sensitive. Explain what leaves the device before first real scan; use sample data by default. No secrets, real home images, locations, or personal catalogue records in Git, logs, screenshots, public demos or external issue attachments. Retain no raw continuous footage. Dispose of transient frames on completion. Whether user-approved item thumbnails are retained locally or privately is TBD. Keep real and sample records separate. Do not claim zero retention at a provider until its terms/settings are verified.

## Cost experiment

Use actual metered requests after owner approval; no paid calls during setup. The initial hypothesis is that sampled frames sent individually or in small batches to a cheaper vision model can feel live for much less than full audio-video sessions. Compare against a genuine live model if authorised. For reference: [Google pricing](https://ai.google.dev/gemini-api/docs/pricing), [video input](https://ai.google.dev/gemini-api/docs/video-understanding), [OpenAI live camera guide](https://developers.openai.com/api/docs/guides/voice-webrtc). Pricing changes; recheck before runs. Use caps on frames, duration, concurrency, output and retries; measure full billable usage including prompt and output.

Deployment, server framework, data store, photo retention and shared-account implementation are intentionally not final. Prefer small, local, no-secret tools before external infrastructure.
