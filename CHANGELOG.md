## 2.0.9 — Connection board selection fix

- Card clicks now add to or remove from a multi-selection by default; Ctrl is no longer required.
- Added clear visual selection marks, an always-current selected-card counter, and a disabled Connect action until at least two cards are selected.
- Dragging cards no longer triggers an accidental selection toggle.
- The Connect action supports two or more cards and creates/updates every pairwise relationship among selected cards.
- Existing connections are updated instead of duplicated, including when endpoints were stored in reverse order.
- Added keyboard-accessible card selection (Enter / Space) and automated unit tests for selection and graph creation.
- Updated app and installer version metadata to 2.0.9.

## 2.0.8 — Glass clarity fix
- Removed the competing full-window legacy Acrylic overlay when the native DWM system backdrop is available.
- Added a tinted base surface and increased opacity across the rail, cards, and controls to prevent desktop text/icons from ghosting through.
- Kept a high-alpha legacy Acrylic fallback only for systems without DWMWA_SYSTEMBACKDROP_TYPE.
- Updated app and setup version labels to 2.0.8.

## 2.0.7
- Replaced opaque installer panels with per-pixel alpha-composited glass surfaces.
- Enabled Windows DWM Acrylic backdrop and transient-window system backdrop where supported.
- Made static text controls transparent so the blurred desktop material remains visible.
- Added graceful compatibility fallback.

## 2.0.6
- Refined installer hierarchy and spacing for a lighter visual feel.
- Replaced heavy warm panels with restrained cool-slate surfaces and subtle gradients.
- Improved brand subtitle fit, shortcut tiles and footer action balance.

## 2.0.5
- Fixed opaque GDI text drawing that caused white highlight rectangles behind custom installer text.
- Refined installer hierarchy, spacing, dark surfaces, outlines and progress footer.

## 2.0.4
- Added custom N Forge icon resources and a branded installer layout.
