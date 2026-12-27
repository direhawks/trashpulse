# TrashPulse

A Home Assistant dashboard card for waste collection dates and countdowns. Choose from 10 modern, 10 retro and 10 animated themes in the Danish or English visual editor.

<img src="assets/trashpulse.png" width="480" alt="Control Room with four example collection sensors">

Add `direhawks/trashpulse` as a custom **Dashboard** repository in HACS, install TrashPulse, refresh Home Assistant and add the card. Select a sensor for each bin. Tap a bin to open its details.

```yaml
type: custom:trashpulse-card
theme: Lid Lift
animation_days: 2
items:
  - entity: sensor.paper_collection
    name: Paper
    symbol: 2
  - entity: sensor.glass_collection
    name: Glass
    symbol: 3
```

Use days remaining, an ISO date or a local date such as `31/12/2026`. Dates without a year use the next occurrence. Optionally select a date attribute. Animated themes highlight only bins due in 0–60 days according to your threshold. Zero means collection day only. Reduced motion is respected. No collection service or phone notifications are included.
