# Experiment 001 — Proposed protocol / Protocolo proposto

Status: **DESIGN PROPOSAL — HOLD FOR IMPLEMENTATION REVIEW**. No measurements, tests or listening results have been collected by this foundation.

## Experimental question / Pergunta experimental

Which of two versions of the same recording does the listener prefer, under controlled playback conditions? A single listener's preference is exploratory evidence, not a population-level conclusion.

Qual de duas versões da mesma gravação a pessoa prefere sob condições controladas? Uma preferência individual é evidência exploratória, não conclusão populacional.

## Trial lifecycle / Ciclo da rodada

1. Select two local files or synthetic fixtures. Validate supported format, channels, duration, decodability and size; refuse unsupported pairs with a clear message.
2. Establish a common excerpt and content alignment; playback start alone is insufficient. Use matching time offsets; do not time-stretch or resample files on disk. Flag uncertain alignment and block qualified comparison.
3. Measure loudness on the exact comparable excerpt using a documented BS.1770-compatible method. Local FFmpeg is a candidate; its version and settings must be recorded. Do not confuse RMS or peak normalization with LUFS matching.
4. For matched mode, attenuate to the lower measured loudness using static gain, with conservative output headroom. Check true peak and verify actual post-gain loudness; if silence or non-finite measurements make matching unreliable, mark the trial unqualified. No EQ, compressor, limiter or remastering. A separately labeled original-level mode may be evaluated independently.
5. Randomize the mapping to A/B for each trial and keep it stable. Conceal source names, source-specific waveforms, metrics, metadata and gain values in the listening UI. Randomize order across repeated trials; no disclosure until the vote is finalized.
6. Schedule both sources against one AudioContext clock with aligned offsets, a common transport and short complementary gain ramps. Recreate one-shot source nodes on seek/restart. Test pause, seek, repeated switching and cleanup; do not claim sample accuracy without verification.
7. Register A, B or no preference plus optional notes. Finalize the vote before revealing the mapping. Prevent silent changes to a finalized vote; distinguish a new trial from edits.
8. Export a local record after finalization. Keep source paths and names out of public artifacts. Use opaque trial-local identifiers; retain any private mapping separately under the owner's control.

Use a consistent excerpt, device, output level and listening environment. Keep listening volume comfortable, allow breaks, and separate original-level and matched-mode comparisons. A/B is a preference task; an ABX extension would need a distinct protocol, chance model and predeclared trial count.

## Proposed acceptance criteria / Critérios de aceite propostos

| ID | Criterion | Proposed verification |
| --- | --- | --- |
| AC01 | Local-only; no external requests during loading, playback, voting or export; no original-file writes | Inspect network traffic and file integrity before/after using synthetic fixtures |
| AC02 | Valid two-file input and controlled handling of invalid, oversized or unsupported input | Positive and negative fixture tests; memory limit defined before loading |
| AC03 | Common excerpt, alignment and shared playback clock; seek and restart preserve alignment | Synthetic impulses and known delays; measure offsets, define and document tolerance before qualification |
| AC04 | Static attenuation with verified loudness matching and headroom | Known synthetic gain differences plus representative cleared signals; propose <=0.5 LU residual mismatch, verify true peak against a predeclared ceiling, fail closed when measurement is invalid |
| AC05 | Clean A/B transitions and one audible source at steady state | Inspect scheduled gains; listen for clicks and test repeated toggles, pause, seek and restart |
| AC06 | Stable randomized mapping per trial; no identity or source-specific clues in normal listening UI | Unit tests and manual inspection; no reveal before finalization |
| AC07 | Vote lifecycle and local export are consistent, including no preference | Unit tests for state transitions, invalid actions, repeat submissions and export fields |
| AC08 | Bounded resource use; only the active pair retained | Measure on the target machine; release old buffers and nodes; no claim of performance until measured |
| AC09 | Public fixtures and reports are synthetic or expressly approved; no private media, credentials or paths tracked | Diff, tracked-file inspection and secret scan; independent human review |

Thresholds above are design proposals, not verified performance or final owner-approved standards. Establish exact measurement versions, browser, sample rates, excerpt length, memory budget, alignment tolerance and peak ceiling before a qualified test. Hidden UI identity is protection against accidental bias, not a cryptographic secrecy guarantee against developer-tool inspection by the local operator.

## Proposed export / Exportação proposta

JSON is the initial canonical format; CSV may be an optional flattened view. Include schema version, trial ID, UTC timestamp, opaque source IDs, excerpt offsets and duration, alignment method, sample rate, measurement tool/version, matching mode, measured loudness and applied gains, true peak, vote, optional notes, qualification status and limitations. Separate the post-vote mapping from pre-vote presentation. Export only by explicit user action; do not upload or log filenames remotely.

No production or proprietary-code access, new mastering, cloud service, AI API, or automatic publication is authorized by this document.

## Reference starting points / Referências iniciais

- [Web Audio API documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [ITU-R BS.1770 recommendation](https://www.itu.int/rec/R-REC-BS.1770)
- [FFmpeg filter documentation](https://ffmpeg.org/ffmpeg-filters.html)

Confirm applicable versions, measurement configuration and browser behavior before implementation.
