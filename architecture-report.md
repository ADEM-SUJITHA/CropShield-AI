# depxray Project Health Report

Generated: 2026-12-03T14:07:09.520Z
Project: `D:\cropshield_ai`

## Summary

| Metric | Value |
| --- | ---: |
| Files | 41 |
| Imports | 94 |
| Circular chains | 0 |
| Orphan files | 1 |
| Files with unused exports | 2 |
| Unresolved imports | 0 |
| DevDeps in production | 0 |
| Import convention violations | 0 |
| Total LOC | 7028 |
| Scan duration | 732.02 ms |

## Top 10 Most Imported Files

| Rank | File | Imported By | Imports |
| ---: | --- | ---: | ---: |
| 1 | `src\\data\\translations.ts` | 21 | 0 |
| 2 | `src\\types.ts` | 11 | 0 |
| 3 | `src\\data\\staticData.ts` | 6 | 1 |
| 4 | `src\\modules\\module-4-soil-health\\soilTranslations.ts` | 4 | 1 |
| 5 | `src\\utils\\agriHelpers.ts` | 4 | 2 |
| 6 | `src\\components\\RichText.tsx` | 2 | 1 |
| 7 | `src\\modules\\module-1-ai-advisor\\Chatbot.tsx` | 2 | 7 |
| 8 | `src\\modules\\module-1-ai-advisor\\chatTranslations.ts` | 2 | 2 |
| 9 | `src\\modules\\module-1-ai-advisor\\index.ts` | 2 | 2 |
| 10 | `src\\modules\\module-2-scheme-quiz\\index.ts` | 2 | 2 |

## Top 10 Most Importing Files

| Rank | File | Imports | Imported By |
| ---: | --- | ---: | ---: |
| 1 | `src\\App.tsx` | 10 | 1 |
| 2 | `src\\modules\\index.ts` | 8 | 0 |
| 3 | `src\\modules\\module-1-ai-advisor\\Chatbot.tsx` | 7 | 2 |
| 4 | `src\\modules\\module-2-scheme-quiz\\SchemeQuiz.tsx` | 5 | 2 |
| 5 | `src\\modules\\module-4-soil-health\\SoilHealthCard.tsx` | 5 | 2 |
| 6 | `src\\modules\\module-3-center-finder\\CenterFinder.tsx` | 4 | 2 |
| 7 | `src\\modules\\module-1-ai-advisor\\ChatMessageBubble.tsx` | 3 | 1 |
| 8 | `src\\modules\\module-4-soil-health\\SoilAnalysisReport.tsx` | 3 | 1 |
| 9 | `src\\modules\\module-4-soil-health\\SoilHealthForm.tsx` | 3 | 1 |
| 10 | `src\\modules\\module-7-weather-advisory\\WeatherAdvisory.tsx` | 3 | 2 |

## Complexity Hotspots

| Rank | File | Complexity | LOC | Exports | Instability |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | `server.ts` | 83 | 564 | 0 | 100% |
| 2 | `src\\modules\\module-7-weather-advisory\\WeatherAdvisory.tsx` | 63 | 345 | 1 | 60% |
| 3 | `src\\utils\\agriHelpers.ts` | 45 | 231 | 5 | 33.33% |
| 4 | `src\\modules\\module-3-center-finder\\CenterFinder.tsx` | 41 | 415 | 1 | 66.67% |
| 5 | `src\\components\\RichText.tsx` | 39 | 208 | 1 | 33.33% |
| 6 | `src\\modules\\module-8-knowledge-base\\KnowledgeBase.tsx` | 30 | 418 | 1 | 50% |
| 7 | `src\\modules\\module-1-ai-advisor\\Chatbot.tsx` | 29 | 334 | 1 | 77.78% |
| 8 | `src\\modules\\module-2-scheme-quiz\\SchemeQuiz.tsx` | 27 | 442 | 1 | 71.43% |
| 9 | `src\\App.tsx` | 26 | 336 | 2 | 90.91% |
| 10 | `src\\modules\\module-4-soil-health\\SoilAnalysisReport.tsx` | 23 | 211 | 1 | 75% |

## Orphan Files

- `server.ts`

## Circular Dependency Chains

_None_

## Unused Exports

| File | Unused exports |
| --- | --- |
| `src\\utils\\agriHelpers.ts` | NPKAdvice (named, type-only, line 19)<br>WeatherDetails (named, type-only, line 65) |
| `src\\types.ts` | QuizQuestion (named, type-only, line 45) |

## Unresolved Imports

_None_

## DevDependencies In Production

_None_

## Import Convention Violations

_None_
