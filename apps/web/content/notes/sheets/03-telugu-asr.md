# Page 3: Telugu speech recognition: what open models can do today, measured

Audience: product teams building voice for Indian languages. Every number below is final; copy exactly, add none.

## One-line summary
We tested six open speech models on Telugu. The best is a 120-million-parameter model that fits on a phone, and a third of its reported errors are spelling and spacing conventions, not mishearing.

## Why we care
We build a voice assistant for Telugu-speaking fish and shrimp farmers. Every spoken turn goes to a paid cloud model today. A small model on the phone would make listening free per use.

## The test
- 200 clips (36.6 minutes) from the FLEURS Telugu test split, one recording per distinct sentence, plus 60 synthetic farm sentences with amounts and quantities (one synthetic voice, not yet checked by a native speaker).
- Scored with word error rate (WER) and character error rate (CER). All models ran on one desktop machine.

## Results on FLEURS Telugu (200 clips)
| Model | Size | WER | Lexical WER | CER |
|---|---|---|---|---|
| Koyal Telugu (Conformer, phone-sized) | 120M | 18.2% | 12.3% | 4.9% |
| Koyal Telugu, 8-bit | 120M | 18.1% | 12.4% | 4.9% |
| Whisper large-v3 fine-tuned on Vaani Telugu | 1.5B | 24.4% | 15.3% | 8.6% |
| Omnilingual CTC | 300M | 42.7% | 37.0% | 10.2% |
| Whisper large-v3 turbo (no Telugu fine-tune) | 0.8B | 84.9% | 81.9% | 43.6% |
| Whisper large-v3 (no Telugu fine-tune) | 1.5B | 138.0% | 136.0% | 85.8% |
Notes to print under the table: plain Whisper large-v3 wrote Kannada script instead of Telugu in 97 of the 200 clips, which is how a WER above 100% happens. A large commercial-grade open model without Telugu training scored 103.9%: language coverage matters more than size.

## The finding: what the 18.2% is made of
Of Koyal's 18.2 points of word error:
- 10.4 points: real mishearing in Telugu script (mostly names and single-vowel slips)
- 5.1 points: words split or joined differently from the reference (both spellings are valid Telugu)
- 1.9 points: English names that the reference writes in Latin letters and the model writes in Telugu
- 0.5 points: numbers written as digits versus words
- 0.3 points: spelling variants
- 0 points: punctuation (already ignored by our scorer)
So 5.9 of the 18.2 points are writing conventions. With those forgiven, the error is 12.3% ("lexical WER"). A second model reviewed our lexical scorer and found 7 ways the first version forgave real errors; all 7 are fixed and are now self-tests.

## On farm sentences (60 synthetic clips)
- Koyal: 15.4% WER, 11.3% lexical, 87.0% of amounts correct.
- Whisper fine-tuned on Vaani: 13.9% WER, 98.7% of amounts correct.
- Lesson: the model with the best general score is not the best at numbers. For an app that records money, amounts are the metric.

## How the best model is built (source: its model card on Hugging Face, adalat-ai/koyal-te-120m-1.0, licence CC-BY-4.0)
- Encoder: a 17-layer Conformer, pretrained without labels on 279,000 hours of raw audio in 22 Indian languages, then fine-tuned on about 1,720 hours of transcribed Telugu.
- Two output heads trained together: CTC (fast, simple) and a transducer that also predicts how long each token lasts (TDT).
- A small vocabulary of 512 word pieces.
- It writes punctuation and numerals, which is why naive scoring punishes it.

## What the open data looks like (sources: the dataset papers)
- IndicVoices: 7,348 hours across 22 languages, 74% unscripted speech, 16,237 speakers.
- Vaani: about 31,270 hours of audio across 165 districts, about 2,067 hours transcribed; people describe pictures in their own dialect.
- The catch we found: the best open Telugu model has already been trained on almost all the open Telugu data. More of the same will not help. The gain has to come from district dialect speech, farm vocabulary, amounts, and Telugu mixed with English.

## Our target and where we are
- Target: under 10% lexical WER on FLEURS and under 8% on real farm recordings, in a model a phone browser can hold.
- Today: 12.3%. Reaching 10% means removing about 22% of the 10.4 points of real mishearing.
- Done: a fine-tuning pipeline that passes an end-to-end smoke test (train, stop, resume, export, quantise, score). Not done: the first real training run.

## Takeaways for a team
1. Split your error rate into classes before you train anything. A third of ours was not error.
2. Pick the metric your product needs. For money, score amounts.
3. Check what the best open model was trained on before you collect the same data again.

Diagrams wanted: (a) horizontal bar chart of WER and lexical WER for the six models (cap the axis at 100% and mark the 138.0% bar as off the scale with its value); (b) a single stacked bar splitting 18.2 into 10.4, 5.1, 1.9, 0.5, 0.3 with labels; (c) a block diagram of the model: audio, features, 17-layer Conformer encoder, two heads (CTC and transducer), text; (d) a simple two-bar comparison of "amounts correct": 87.0% against 98.7%.
