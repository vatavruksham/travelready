# TravelReady — Image Guide

## Concept
AI Travel Checklist — builds smart, weather-aware packing lists tailored to destination, trip type, and duration.

## Local Images

### Hero
| File | Purpose |
|------|---------|
| `images/hero/ai-packing-studio.jpg` | Open suitcase being packed neatly with travel essentials on a bed |

### Features
| File | Feature |
|------|---------|
| `images/features/smart-lists.jpg` | Flat-lay of organized travel packing items on a grid |
| `images/features/weather-aware.jpg` | Suitcase packed with both summer and winter clothing, sun and rain cloud motifs |
| `images/features/docs-reminders.jpg` | Passport, boarding pass, and alarm clock on a desk |
| `images/features/share-lists.jpg` | Two travelers smiling while looking at a phone together |
| `images/features/templates.jpg` | Three travel bag types (beach tote, briefcase, hiking backpack) side by side |
| `images/features/offline-pdf.jpg` | Hand holding a phone with a checklist UI at an airport gate |

## Avatars
DiceBear Notionists: `https://api.dicebear.com/7.x/notionists/svg?seed=NAME`

## Regeneration Prompts
Keep **zero readable text** in every image. Style: bright modern lifestyle photography, teal and sky blue palette.

1. **Hero:** Open suitcase on a bed being packed with clothes, passport, and travel gear, ocean view in background
2. **Smart Lists:** Flat-lay of folded clothes, passport, phone, and toiletries arranged in a neat grid
3. **Weather-Aware:** Suitcase with summer and winter items, sun icon on one side and rain cloud on the other
4. **Docs & Reminders:** Passport and boarding pass stacked on a planner with a small alarm clock nearby
5. **Share Lists:** Two travelers looking at a phone screen together, smiling, luggage nearby
6. **Templates:** Three distinct travel bags (beach, business, hiking) each packed with matching gear
7. **Offline PDF:** Hand holding a phone showing a checklist UI with checkmarks, airplane visible through an airport window

## Notes
- All images are local under `public/images/`, compressed with ImageMagick (`quality 82`)
- No marketing copy or readable text baked into any generated art
- Every `<img>` has descriptive alt text and `loading="lazy"` (hero uses `loading="eager"`)
