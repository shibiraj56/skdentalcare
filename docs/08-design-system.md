# Phase 02 design system

## Brand analysis

The supplied logo establishes a warm yellow/gold field, a deep burgundy wordmark, a dark accent, and a dental mark. The website shell preserves the original logo without recolouring or distortion. The UI palette translates that warmth into a calmer healthcare system: deep teal carries actions and trust, warm white creates breathing room, muted gold provides small emphasis, and burgundy is reserved for logo-adjacent moments.

## Semantic palette

| Token       | Purpose                                             |
| ----------- | --------------------------------------------------- |
| Deep teal   | Primary action, navigation emphasis, footer surface |
| Forest      | Secondary text and soft action surfaces             |
| Warm white  | Page canvas                                         |
| White       | Raised cards and controls                           |
| Mint        | Secondary surfaces and positive reassurance         |
| Muted gold  | Brand accent and editorial highlights               |
| Burgundy    | Logo-adjacent accent; not used for long text        |
| Ink / slate | Strong and muted text                               |

Focus uses a brighter teal to remain visible against both warm white and deep teal surfaces. Success, warning, and error tokens are included for later forms even though no patient data form is active in Phase 02.

## Typography

The shell uses a low-dependency system pairing: Georgia for display headlines and Trebuchet MS / Segoe UI for body copy. This keeps font loading light and avoids a third-party font request while preserving a distinctive editorial heading voice. Both stacks have broad Latin support; Tamil copy should be reviewed in Phase 03 with a Tamil-capable fallback or approved self-hosted font if the clinic supplies localized content.

## Motion

Motion uses opacity and transform for the hero and development preview. Global reduced-motion CSS disables transitions and animations. No scroll hijacking or delayed content access is used.
