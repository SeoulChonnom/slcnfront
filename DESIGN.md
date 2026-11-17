---
version: beta
name: Seoul-Quiet-Editorial
description: A photography-first personal Seoul diary interface. The project retains its warm paper, Seoul Pink, white, and ink-black palette, while adopting a quiet editorial visual system: generous whitespace, full-width editorial sections, compact pill actions, quiet elevation on content, consistent typography, and content-first layouts. Content surfaces stay flat; navigation chrome is a deliberate exception rendered as floating Seoul Glass. The application logo is supplied separately and must be used as the sole brand mark.

colors:
  primary: "#FE9FC8"
  primary-focus: "#FF7FB8"
  primary-on-dark: "#FE9FC8"
  # Accent-muted is Seoul Pink darkened until it clears 4.5:1 as TEXT on
  # canvas/pearl/soft-pink. focus-ring reuses it as the keyboard focus
  # indicator (a non-text use, 3:1 minimum) because neither primary nor
  # primary-focus clears 3:1 on any surface. See §3 and §8.5.
  accent-muted: "#A34F6D"
  focus-ring: "{colors.accent-muted}"
  focus-ring-dark: "{colors.primary-on-dark}"

  ink: "#1B1B1B"
  body: "#1B1B1B"
  # Three text tiers, no more: `body` (titles, values, prose), then
  # `body-secondary` (descriptive sentences, helper text, read-view labels),
  # then `body-muted` (metadata: dates, counts, captions, badges). Each tier
  # must be visibly darker than the next, so the gaps are part of the spec:
  # on canvas they measure 16.43 / 7.93 / 5.29:1. `body-muted` already sits
  # on the AA floor against soft-pink (4.77:1), so there is no room for a
  # fourth tier below it; do not add one. See §3 Text hierarchy.
  body-secondary: "#544C50"
  body-muted: "#6F666A"
  body-on-dark: "#FFFFFF"
  # Text on a dark editorial section inside the LIGHT theme. Mirrors the
  # dark-theme tiers below so a dark section reads the same in both themes.
  body-secondary-on-dark: "#BDB3B7"
  body-muted-on-dark: "#989094"

  canvas: "#FFF8F8"
  canvas-pure: "#FFFFFF"
  surface-pearl: "#FFFFFF"
  surface-soft: "#FFE8EF"
  surface-muted: "#F8EEF1"

  surface-dark-1: "#1B1B1B"
  surface-dark-2: "#242124"
  surface-dark-3: "#2B2629"

  divider-soft: "rgba(27, 27, 27, 0.08)"
  hairline: "rgba(27, 27, 27, 0.12)"
  overlay: "rgba(27, 27, 27, 0.42)"
  # A lighter scrim for dialogs that pair it with a blur rather than
  # relying on opacity alone.
  overlay-soft: "rgb(70 40 55 / 28%)"

  on-primary: "#1B1B1B"
  on-dark: "#FFFFFF"

  # Two border steps, no more. `border` is the hairline every card, pill,
  # and track draws; `border-strong` is the single step darker used where a
  # dashed or load-bearing edge has to read on its own. Anything between
  # them is invisible at 1px and must not be added.
  border: "#EFE0E5"
  border-strong: "#EAD9DF"
  stripe-highlight: "#FCF4F6"
  icon-soft: "#D8A9BC"
  icon-muted: "#C58EA3"
  focus-halo: "rgb(254 159 200 / 20%)"

  # Warm shadow tints. The avatar stack casts pink-grey, not the ink-grey
  # of shadow-floating.
  shadow-warm: "rgb(150 110 130 / 18%)"
  shadow-warm-strong: "rgb(150 80 110 / 35%)"

  # Disabled controls stay warm. A neutral #F5F5F5/#A3A3A3 pair reads as a
  # second design system nested inside this one.
  surface-disabled: "{colors.surface-muted}"
  body-disabled: "#9C9295"

  # Korean calendars mark Sunday red and Saturday blue, so these are
  # semantic rather than decorative. Sunday resolves through `error` so it
  # follows that token across themes on its own.
  weekend-sun: "{colors.error}"
  weekend-sat: "#2F66B4"

  pink-mesh-end: "#F793C2"

  # Semantic — fill + on-fill text + subtle surface tint + border per
  # state, each contrast-verified. See §3 for the full table. The border is
  # decoration beside already-coloured text and is never the sole indicator
  # of the state, so it is not held to 3:1; the error indicator ON A
  # CONTROL is `error` itself.
  success: "#15794F"
  success-on: "#FFFFFF"
  success-surface: "#EAF6F0"
  success-border: "#BFE5CF"
  error: "#C53030"
  error-on: "#FFFFFF"
  error-surface: "#FFF1F1"
  error-border: "#F2CACA"
  warning: "#955B0A"
  warning-on: "#FFFFFF"
  warning-surface: "#FBEFE0"
  warning-border: "#E8D08A"

  # ── Dark theme ─────────────────────────────────────────────────────
  # These are VALUES for the dark theme, not additional CSS token names.
  # In `src/styles/tokens.css` they are applied by redefining the LIGHT
  # token names above inside a single `:root[data-theme="dark"]` block, so
  # a component reads one name in both themes and never branches on the
  # theme. The `-dark` suffix here marks which theme a value belongs to;
  # it is not a name any rule may reference. Only tokens whose value
  # differs are listed — everything else is inherited from the light
  # palette. All pairs are checked against surface-dark-1/2/3 with the
  # same relative-luminance formula as §3.
  canvas-dark: "{colors.surface-dark-1}"
  canvas-pure-dark: "{colors.surface-dark-2}"
  surface-pearl-dark: "{colors.surface-dark-2}"
  surface-soft-dark: "{colors.surface-dark-3}"
  surface-muted-dark: "#211D20"

  ink-dark: "#FFFFFF"
  body-dark: "#FFFFFF"
  # The dark tiers mirror the light ones: 17.22 / 8.44 / 5.54:1 on
  # surface-dark-1. Until 2026-11-16 `body-muted-dark` was #D8CED2, which
  # measures 11.22:1 -- so close to white (17.22:1) that titles, values and
  # captions all read as the same bright text and the dark theme had no
  # hierarchy, while the light theme (16.43 vs 5.29:1) did. #989094 is the
  # dimmest value that still clears 4.5:1 on the lightest dark surface
  # (4.78:1 on surface-dark-3); #8B8387, proposed first, fails there (4.03).
  body-secondary-dark: "#BDB3B7"
  body-muted-dark: "#989094"
  # Seoul Pink needs no darkening on ink (7.80–9.03:1), while accent-muted
  # weakens to 2.76–3.20:1, so accent text and the focus ring revert to
  # plain pink here.
  accent-muted-dark: "{colors.primary-on-dark}"
  focus-ring-dark: "{colors.primary-on-dark}"

  divider-soft-dark: "rgba(255, 255, 255, 0.09)"
  hairline-dark: "rgba(255, 255, 255, 0.14)"
  overlay-dark: "rgba(0, 0, 0, 0.6)"
  overlay-soft-dark: "rgba(0, 0, 0, 0.45)"
  border-dark: "#3A3438"
  border-strong-dark: "#4A4247"
  stripe-highlight-dark: "#262023"

  icon-soft-dark: "#8A6A76"
  icon-muted-dark: "#A3808E"
  surface-disabled-dark: "{colors.surface-dark-3}"
  body-disabled-dark: "#7D7378"
  on-primary-dark: "#1B1B1B"

  # On near-black an 8% ink shadow is invisible, so elevation goes opaque
  # and deeper rather than staying a tint.
  shadow-warm-dark: "rgb(0 0 0 / 45%)"
  shadow-warm-strong-dark: "rgb(0 0 0 / 60%)"

  # The light values were pushed DARK so white-on-fill and fill-as-text-on-
  # tint both cleared 4.5:1 on paper; on ink they have to go the other way.
  # The *-surface tints become low-alpha washes of the fill, because the
  # pale pastels would glow on a dark ground.
  success-on-dark: "#34D399"
  error-on-dark: "#FF6B6B"
  warning-on-dark: "#F2A93B"

  # #2F66B4 measures 2.61–3.02:1 on the dark surfaces and fails; lifted to
  # 6.14–7.11:1 while staying unmistakably blue beside the Sunday red.
  weekend-sat-dark: "#7AA9E8"

  # A true cast shadow models one surface occluding another, so it stays
  # black in both themes. Anything that tints a surface uses ink or
  # shadow-warm, which do flip.
  cast: "rgb(0 0 0 / 20%)"

typography:
  font-stack-display: "Pretendard, system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
  font-stack-body: "Pretendard, system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"

  # The ramp, measured from the codebase rather than asserted over it. An
  # earlier version documented 56 / 40 / 34 / 28 / 21 / 17 / 14 / 13 / 12
  # while the app actually used nearly every integer px from 11 to 24 and
  # never used 40 or 56 at all — the spec and the product had drifted apart
  # in both directions. The small end below is unchanged from what the app
  # already used most (12/13/14/15/16 cover 159 declarations); the sparse
  # 17-34 range was consolidated onto five steps, each move at most 2px.
  #
  # Note that `body` is 15px, not the 17px previously written here. 17px
  # appeared five times in the whole codebase; 15px appeared thirty.

  # 40px survives only as the upper endpoint of the hero's fluid clamp
  # (clamp(28px, 3.4vw, 40px)); no rule sets it as a fixed size.
  #
  # Each step below carries the CSS custom property that implements its
  # size, defined in `src/styles/tokens.css`. Until 2026-08-31 this ramp
  # existed only here, as prose: all 234 font-size declarations in the app
  # were literals. 230 of them mapped onto these steps and now read the
  # token. Tokens are one per distinct SIZE, so steps that differ only in
  # weight share one -- body and body-strong are both --text-body and part
  # on --weight-body / --weight-strong; caption, caption-strong and
  # button-utility all share --text-caption.
  #
  # Four declarations were left literal because they sat off this ramp
  # (17px x2, 20px x1, 11px x1), as did three fluid clamp() sizes on the
  # home hub whose endpoints (56px, 44px) exceeded display-xl. The 2026-11-16
  # ramp below settled that: they came back onto it (resolved 2026-11-17).
  # The only literal font size left in `src/styles` is the hero clamp.
  #
  # ── 2026-11-16: the ramp is cut from eleven sizes to six ──────────────
  # The paragraphs above describe how the eleven-step ramp was derived. It
  # was faithful to the codebase and that was the problem: the small end
  # kept 12/13/14/15/16, five sizes one pixel apart, and a one-pixel step
  # does not read as hierarchy. A rendered audit of the live app found six
  # to nine sizes on a single screen (the home hub showed nine across 232
  # characters), and no size difference between a value and its caption.
  #
  # The ramp below is therefore prescriptive, not measured. Every adjacent
  # pair now differs by at least 2px at the small end and by a ratio of
  # 1.3 or more above 16px. Five steps are retired and listed under
  # `retired` with the step that replaces each, so the migration was
  # mechanical. The migration landed on 2026-11-17: `src/styles/tokens.css`
  # now defines the six steps below, the five retired tokens are gone, and
  # `--text-body` is 16px. The guard is `src/styles/__tests__/type-ramp.test.ts`.
  display-xl:
    # Hero only, and only as the upper end of clamp(28px, 3.4vw, 40px).
    fontFamily: "{typography.font-stack-display}"
    fontSize: 40px
    token: "--text-display-xl"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em

  display-md:
    # The page title. One per page, the same size on every page.
    fontFamily: "{typography.font-stack-display}"
    fontSize: 28px
    token: "--text-display-md"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em

  tagline:
    # The section title, and the pull quote of a one-line review.
    fontFamily: "{typography.font-stack-display}"
    fontSize: 21px
    token: "--text-tagline"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em

  body-strong:
    # Card titles, list-row titles, and the VALUE in a label/value pair.
    fontFamily: "{typography.font-stack-body}"
    fontSize: 16px
    token: "--text-body"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: -0.01em

  body:
    # Prose and every text input. 16px is also the floor below which iOS
    # Safari zooms the page when an input takes focus.
    fontFamily: "{typography.font-stack-body}"
    fontSize: 16px
    token: "--text-body"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.01em

  caption:
    fontFamily: "{typography.font-stack-body}"
    fontSize: 14px
    token: "--text-caption"
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.01em

  caption-strong:
    fontFamily: "{typography.font-stack-body}"
    fontSize: 14px
    token: "--text-caption"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em

  button-utility:
    fontFamily: "{typography.font-stack-body}"
    fontSize: 14px
    token: "--text-caption"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.01em

  fine-print:
    # Metadata only: dates, counts, badges, tab-bar labels. Never a
    # sentence. The smallest size in the app; nothing renders below 12px.
    fontFamily: "{typography.font-stack-body}"
    fontSize: 12px
    token: "--text-fine"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: -0.01em

  # Retired on 2026-11-16 and removed from `tokens.css` on 2026-11-17. Each
  # row names the step that replaced it. Where
  # two replacements are given, the first is the default and the second
  # applies only to the case named. `uses` is the count of `var(--token)`
  # references in `src/styles` on 2026-11-16 -- the size of the migration.
  retired:
    display-lg:
      fontSize: 34px
      token: "--text-display-lg"
      uses: 7
      replaceWith: "display-md"
    display-sm:
      fontSize: 24px
      token: "--text-display-sm"
      uses: 11
      replaceWith: "tagline"
    lead:
      fontSize: 18px
      token: "--text-lead"
      uses: 18
      replaceWith: "body-strong (card and row titles); tagline (section headings)"
    body-lg:
      fontSize: 16px
      token: "--text-body-lg"
      uses: 24
      replaceWith: "body (same size; --text-body itself moves from 15px to 16px)"
    nav-link:
      fontSize: 13px
      token: "--text-nav"
      uses: 49
      replaceWith: "caption (readable text, navigation links); fine-print (metadata)"

rounded:
  none: 0px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 24px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 80px
  section-lg: 112px

layout:
  # A page picks exactly one of the first three as its frame, by template
  # type -- see §5 The Page Frame Rule. `content-shell` equals the header
  # capsule's cap (77.5rem, §8.1) so list content lines up with the chrome
  # above it. `content-wide` is for full-bleed media only, never a frame.
  content-text: 760px
  content-standard: 1080px
  content-shell: 1240px
  content-wide: 1440px
  # Distance from the bottom of the sticky header to a page's first line
  # (the breadcrumb where there is one, otherwise the title).
  page-top: 32px
  page-gutter-mobile: 20px
  page-gutter-tablet: 32px
  page-gutter-desktop: 48px

elevation:
  none: "none"
  hairline: "0 0 0 1px rgba(27, 27, 27, 0.08)"
  image-resting: "3px 5px 30px rgba(27, 27, 27, 0.18)"
  floating-bar: "0 8px 30px rgba(27, 27, 27, 0.08)"

motion:
  duration-fast: 160ms
  duration-default: 240ms
  duration-page: 360ms
  easing-standard: "cubic-bezier(0.2, 0, 0, 1)"
  press-scale: 0.96

components:
  app-header:
    backgroundColor: "rgba(255, 248, 248, 0.82)"
    textColor: "{colors.ink}"
    height: 56px
    backdropFilter: "saturate(180%) blur(20px)"
    borderBottom: "1px solid {colors.divider-soft}"

  app-logo:
    source: "Use the separately supplied project logo asset"
    maxHeight: 28px
    treatment: "No recoloring, no generated substitute, no decorative container"
    altText: "Project logo"

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    minHeight: 44px
    border: "none"

  button-primary-focus:
    outline: "2px solid {colors.focus-ring}"
    outlineOffset: 3px
    # colors.primary-focus does not meet this need: measured at 2.23 / 2.34 /
    # 2.01:1 against canvas / white / soft-pink, below the WCAG 1.4.11 3:1
    # minimum. colors.focus-ring (colors.accent-muted, #A34F6D) measures
    # 5.14 / 5.39 / 4.63:1 on the same three surfaces. Applies to every
    # focusable control, not only buttons — see §8.5 and §13.

  button-secondary:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "11px 22px"
    minHeight: 44px
    border: "1px solid {colors.hairline}"

  button-utility:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-utility}"
    rounded: "{rounded.sm}"
    padding: "8px 15px"
    # 36px is the VISIBLE height. On touch devices the hit area is still
    # 44px -- see §13 The Hit Area Rule.
    minHeight: 36px

  button-ghost:
    # Cancel, back, and any action that must be present but must not
    # compete with the primary.
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: "11px 16px"
    minHeight: 44px
    border: "none"

  button-danger-quiet:
    # The destructive ENTRY POINT on a page or form: error-coloured text,
    # no fill. The filled danger button (§8.5) is reserved for the
    # confirming action inside a confirmation dialog, so a filled red
    # button never sits beside, or outranks, a page's primary action.
    backgroundColor: "transparent"
    textColor: "{colors.error}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: "11px 16px"
    minHeight: 44px
    border: "none"

  button-icon:
    backgroundColor: "rgba(255, 255, 255, 0.72)"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
    backdropFilter: "blur(14px)"
    border: "1px solid rgba(27, 27, 27, 0.06)"

  text-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    decoration: "underline"
    decorationColor: "{colors.primary}"
    decorationThickness: 2px
    underlineOffset: 4px

  hero-record:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    minHeight: "72vh"
    padding: "{spacing.section-lg} 0 {spacing.section}"
    rounded: "{rounded.none}"

  hero-image:
    aspectRatioDesktop: "16 / 9"
    aspectRatioMobile: "4 / 5"
    objectFit: "cover"
    roundedDesktop: "{rounded.xl}"
    roundedMobile: "{rounded.lg}"
    shadow: "{elevation.image-resting}"

  record-section-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: "{spacing.section} 0"
    rounded: "{rounded.none}"

  record-section-pink:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    padding: "{spacing.section} 0"
    rounded: "{rounded.none}"

  record-section-dark:
    backgroundColor: "{colors.surface-dark-1}"
    textColor: "{colors.on-dark}"
    padding: "{spacing.section} 0"
    rounded: "{rounded.none}"

  outing-card:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
    border: "1px solid {colors.hairline}"
    shadow: "{elevation.none}"

  outing-card-featured:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    border: "none"
    shadow: "{elevation.none}"

  metadata-chip:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "8px 13px"
    minHeight: 32px

  category-chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: "9px 15px"

  search-input:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: 46px
    border: "1px solid {colors.hairline}"

  text-input:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
    minHeight: 48px
    border: "1px solid {colors.hairline}"

  textarea:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
    minHeight: 180px
    border: "1px solid {colors.hairline}"

  floating-add-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 56px
    shadow: "{elevation.floating-bar}"

  floating-filter-bar:
    backgroundColor: "rgba(255, 248, 248, 0.84)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    minHeight: 60px
    padding: "8px 12px"
    backdropFilter: "saturate(180%) blur(20px)"
    border: "1px solid {colors.divider-soft}"
    shadow: "{elevation.floating-bar}"

  empty-state:
    # Compact: one sentence and one action, sized to its content. It never
    # reserves the height of the content it stands in for -- see §8.9.
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink}"
    headingTypography: "{typography.body-strong}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    border: "none"

  modal:
    backgroundColor: "{colors.canvas-pure}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    border: "1px solid {colors.divider-soft}"
    shadow: "0 24px 80px rgba(27, 27, 27, 0.16)"

  footer:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.body-muted}"
    typography: "{typography.fine-print}"
    padding: "48px 0"

  calendar-toolbar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderBottom: "1px solid {colors.divider-soft}"
    padding: "{spacing.lg} {spacing.xl}"

  calendar-grid:
    backgroundColor: "{colors.canvas-pure}"
    headerBackgroundColor: "{colors.canvas}"
    todayHighlight: "{colors.surface-soft}"
    eventBubble: "{colors.primary}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.divider-soft}"

  segmented-control:
    # The active segment is Seoul Pink, not canvas-pure. A white thumb on
    # a surface-muted track measures 1.14:1 in the light theme and 1.05:1
    # in the dark theme (#242124 on #211D20): the selected option could
    # not be told from the others. Pink on the track is paired with
    # weight 600 on the active label, so the state is never colour-only.
    backgroundColor: "{colors.surface-muted}"
    activeBackgroundColor: "{colors.primary}"
    textColor: "{colors.body-secondary}"
    activeTextColor: "{colors.on-primary}"
    activeFontWeight: 600
    rounded: "{rounded.pill}"
    # Visible height. The hit area is 44px on touch devices (§13).
    height: 36px
    innerPadding: 4px

  step-indicator:
    # One step indicator for every multi-step form (§8.15). It is a
    # progress display, not a tab row: no pill outline, no button look.
    completedColor: "{colors.primary}"
    activeColor: "{colors.ink}"
    inactiveColor: "{colors.body-muted}"
    connectorColor: "{colors.divider-soft}"
    typography: "{typography.caption-strong}"

  form-label:
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    requiredMarkColor: "{colors.accent-muted}"

  form-action-bar:
    # Opaque, so a sticky bar never shows the form scrolling through it.
    backgroundColor: "{colors.canvas}"
    borderTop: "1px solid {colors.divider-soft}"
    padding: "{spacing.md} 0"

  data-row:
    # A label/value pair on a read-only screen. The value leads; see §8.16.
    labelColor: "{colors.body-muted}"
    labelTypography: "{typography.caption}"
    valueColor: "{colors.ink}"
    valueTypography: "{typography.body-strong}"
    absentValue: "—"
    absentValueColor: "{colors.body-muted}"
---

# Design System: Seoul Quiet Editorial

## 1. Overview

This interface is a personal visual journal for recording trips around Seoul. Its purpose is not to behave like a dense productivity dashboard. It should feel like a quiet, curated archive in which each outing, photograph, date, neighborhood, and short memory receives enough space to be appreciated.

The design adopts a quiet editorial, content-first approach:

- Interface chrome recedes behind personal photographs and writing.
- Large editorial sections replace decorative scrapbook layering.
- Whitespace, surface changes, and typography establish hierarchy.
- Interactive elements use compact pill shapes and restrained motion.
- Cards remain flat and calm; shadows are reserved for imagery and truly floating UI.
- The project’s existing warm pink palette remains the visual identity.

The separately supplied logo is the only approved brand mark. Do not recreate, redraw, recolor, or replace it with a text logo.

---

## 2. Creative North Star: "A Quiet Seoul Photo Journal"

The creative direction is **A Quiet Seoul Photo Journal**.

The interface should resemble a carefully edited travel book or photography exhibition rather than a scrapbook collage. The user’s records are the artifacts; the interface is only the gallery wall.

### Core qualities

- **Personal:** Dates, captions, locations, and memories feel intimate.
- **Photography-first:** A record’s image is usually its strongest visual element.
- **Calm:** Avoid visual competition between UI elements.
- **Editorial:** Large headlines and generous spacing create a reading rhythm.
- **Warm:** Pink-tinted paper surfaces preserve the project’s original character.
- **Precise:** Components use consistent radii, spacing, and interaction states.

---

## 3. Color Strategy

The original project palette is retained. External blue accent systems are not imported.

### Core palette

- **Seoul Pink — `{colors.primary}` `#FE9FC8`**  
  The primary action and selection color. Use for primary buttons, selected chips, progress indicators, small highlights, and occasional section emphasis.

- **Pink Mesh — `linear-gradient(180deg, {colors.primary} 0%, {colors.pink-mesh-end} 100%)`**  
  The signature background surface. Used on navigation shells (header, mobile nav), card accent sections, and surface-level backgrounds that need a warm tonal identity. Applied via the `.pink-mesh` utility class.

- **Warm Paper — `{colors.canvas}` `#FFF8F8`**  
  The default page canvas. It replaces pure white as the dominant background and gives the diary a softer reading environment.

- **Pure White — `{colors.canvas-pure}` `#FFFFFF`**  
  Used for cards, inputs, modals, and content surfaces that need separation from Warm Paper.

- **Soft Pink Surface — `{colors.surface-soft}` `#FFE8EF`**  
  Used for alternating sections, metadata chips, empty states, and subtle grouping.

- **Ink — `{colors.ink}` `#1B1B1B`**  
  Used for primary text, icons, dark actions, and dark editorial sections.

### Color hierarchy rules

1. Use **Seoul Pink** for action and selection, not as a large default page background.
2. Use **Warm Paper** as the dominant canvas.
3. Use **Pure White** to lift interactive or readable content.
4. Use **Ink** for typography and occasional full-width dark sections.
5. Use surface shifts and whitespace before adding borders.
6. Do not introduce additional brand colors without a functional requirement.
7. Use the **pink-mesh gradient** only for navigation shells and designated accent surfaces. Avoid other arbitrary decorative gradients.

### Contrast

Because Seoul Pink is light, text placed on it should normally use `{colors.ink}`, not white. White text is reserved for Ink or other verified dark surfaces.

All ratios below use the WCAG 2.x relative-luminance contrast formula (`(L1 + 0.05) / (L2 + 0.05)` over sRGB-linearized channels). Thresholds: 4.5:1 for normal text (WCAG 1.4.3), 3:1 for large text, UI component boundaries, and focus indicators (WCAG 1.4.3 large-text / 1.4.11 non-text).

**Focus ring.** The keyboard focus indicator must clear 3:1 against every surface it can appear on (canvas, white, soft-pink). Neither brand pink does:

| Colour | vs canvas #FFF8F8 | vs white #FFFFFF | vs soft-pink #FFE8EF | Pass? |
|---|---|---|---|---|
| `primary` #FE9FC8 | 1.82:1 | 1.91:1 | 1.64:1 | Fail |
| `primary-focus` #FF7FB8 | 2.23:1 | 2.34:1 | 2.01:1 | Fail |
| `accent-muted` #A34F6D (`focus-ring`) | 5.14:1 | 5.39:1 | 4.63:1 | **Pass** |

`focus-ring` is the token every `:focus-visible` rule in the app must use. On dark surfaces `accent-muted` weakens (2.76–3.20:1, failing on two of three), so the dark theme redefines `focus-ring` as plain Seoul Pink (`colors-dark.focus-ring`), which reaches 7.80–9.03:1 against `surface-dark-1/2/3` — dark ink is exactly the background Seoul Pink was always high-contrast against. Rules do not branch on the theme: they name `focus-ring` and the theme supplies the value.

**Danger button.** `button` `data-variant="danger"` puts `canvas-pure` (white) text on an `error` fill. The original `#D64545` measured 4.38:1, below the 4.5:1 text minimum:

| Fill | White-text contrast | Pass? |
|---|---|---|
| `#D64545` (previous) | 4.38:1 | Fail |
| `error` #C53030 (adopted) | 5.47:1 | **Pass** |

**Semantic triad.** `success`, `error`, and `warning` are each a fill + on-fill text + subtle surface tint, verified against every light surface the fill can sit on directly (e.g. `border-left-color` accents) and against its own surface tint:

| State | Fill | vs canvas | vs white | vs soft-pink | on-fill (white) | on own surface tint |
|---|---|---|---|---|---|---|
| Success | `#15794F` | 5.16:1 | 5.41:1 | 4.65:1 | 5.41:1 | 4.88:1 (`#EAF6F0`) |
| Error | `#C53030` | 5.22:1 | 5.47:1 | 4.70:1 | 5.47:1 | 4.98:1 (`#FFF1F1`) |
| Warning | `#955B0A` | 5.30:1 | 5.56:1 | 4.77:1 | 5.56:1 | 4.90:1 (`#FBEFE0`) |

All three clear both the 4.5:1 text minimum and the 3:1 non-text minimum on every light surface. The original `warning` (`#F2A93B`) returns as the dark theme's `warning`: it fails badly on light surfaces (white-text 2.00:1) but reaches 7.45–8.62:1 against the dark surfaces below, so nothing about the original value was wrong — it was only ever safe on dark ink.

**Button text on Seoul Pink itself is unaffected.** `on-primary` (ink `#1B1B1B`) on `primary` `#FE9FC8` measures 9.03:1 — this pairing was never the bug; only the *focus ring* and the *danger fill* were.

### Text hierarchy

Text has exactly three colour tiers. Hierarchy on a screen comes from these tiers first, then from size (§4), then from weight.

| Tier | Token | Use for | Never use for |
|---|---|---|---|
| Primary | `body` / `ink` | Page and section titles, the value in a label/value pair, the title of a card or row, prose the user wrote | Labels, captions, helper text |
| Secondary | `body-secondary` | Descriptive sentences, helper and hint text, labels on read-only screens, inactive navigation | Titles, values |
| Muted | `body-muted` | Metadata: dates, counts, units, badges, captions, placeholders | Anything longer than one short line |

Measured contrast, same formula as above. Every cell clears 4.5:1, and each tier is separated from the next by a visible step in both themes:

| Tier | Light value | canvas | white | soft-pink | surface-muted | Dark value | dark-1 | dark-2 | dark-3 | surface-muted-dark |
|---|---|---|---|---|---|---|---|---|---|---|
| Primary | `#1B1B1B` | 16.43 | 17.22 | 14.80 | 15.17 | `#FFFFFF` | 17.22 | 15.93 | 14.87 | 16.65 |
| Secondary | `#544C50` | 7.93 | 8.31 | 7.14 | 7.32 | `#BDB3B7` | 8.44 | 7.81 | 7.29 | 8.16 |
| Muted | `#6F666A` | 5.29 | 5.55 | 4.77 | 4.89 | `#989094` | 5.54 | 5.12 | 4.78 | 5.35 |

**Why the dark theme changed and the light theme did not.** The previous dark `body-muted` (`#D8CED2`) measured 11.22:1 against white's 17.22:1. Both are simply "bright", so a title, its description, and its caption were indistinguishable and the eye had nowhere to land. The light theme never had this problem (16.43 vs 5.29:1). The dark Muted value was therefore brought down to mirror the light one, and a Secondary tier was added in both themes for sentence-length text that Muted is too dim to carry.

**Rules.**

1. A screen has one focal element in Primary at the largest size it uses. Everything else is subordinate to it.
2. If more than about a third of a screen's text is Primary, the tiers have been misapplied. Reading screens that are mostly user prose are the exception.
3. Pink (`accent-muted` in light, `primary` in dark) is for actions and selection. It is not a fourth text tier and is not used to make a label stand out.
4. The implementation once had three names for the old single value — `--color-body-muted`, `--color-ink-muted`, `--color-ink-soft`. On 2026-11-17 they collapsed to `--color-body-muted` and the two aliases were removed; the Secondary tier is the new token `--color-body-secondary`. `src/styles/__tests__/text-tier-contrast.test.ts` holds the three tiers to the contrast table above.

---

## 4. Typography

The typography follows restrained editorial sizing, spacing, and weight discipline on a single bundled family.

### Font strategy

Use:

`Pretendard, system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`

Pretendard is bundled with the app and draws both Hangul and Latin, so the interface renders identically on every OS. This replaces an earlier Inter-based stack: Inter carries no Hangul, so every Korean character — which is nearly all of this interface — silently fell through to whatever gothic the operating system happened to provide.

Load only the weights the ramp below uses, through the per-weight dynamic subsets (`pretendard/dist/web/static/Pretendard-Regular.css` and `Pretendard-SemiBold.css`). The browser then fetches only the Hangul ranges a page actually renders. Do not add a weight to the ramp without also adding its stylesheet.

### Hierarchy principles

- The ramp has exactly six sizes: 40 (hero only), 28, 21, 16, 14, 12px. A size that is not on the ramp is a defect, not a nuance.
- The ramp has exactly two weights: `--weight-body` (400) and `--weight-strong` (600). No literal `font-weight` numbers in component CSS.
- The hero headline is fluid, `clamp(28px, 3.4vw, 40px)` / 600, with tight line-height. It is the only fluid size.
- The page title is 28px / 600 on every page. A page does not choose its own title size.
- Section titles are 21px / 600.
- Body text is 16px / 400 with a 1.5 line-height. Text inputs are 16px as well.
- Strong text uses weight 600. Never 700 or 800: emphasis comes from size, space, and colour, not from another weight step. This includes `<strong>`, `<b>` and `<th>`, whose browser default is `bold` (700): the base stylesheet must set them to `--weight-strong`, because only the 400 and 600 files are loaded and 700 renders as a synthesised bold.
- Avoid weight 500 as an intermediate default.
- Express sizes in `rem` so browser and OS text-size settings still apply.
- Use negative letter-spacing on display text.
- Keep diary body copy spacious and highly readable.
- Do not use handwriting fonts as a primary UI font.
- The user’s writing should provide the personality; typography should provide clarity.

### Information hierarchy

A calm interface is not one where everything is equally quiet. When every element has the same brightness, size and weight, nothing is found quickly. These rules exist so that each screen answers one question at a glance.

**The One Focal Element Rule.** Before laying out a screen, name the single thing the user came to see — a record's title, a day's schedule, a property's rating. That element alone takes the largest size and the Primary colour tier (§3). If two elements compete for it, the screen has two jobs and should be reordered or split.

**The Value Leads Rule.** In any label/value pair the value is what differs from row to row, so the value is emphasised and the label recedes. On read-only screens the label is `caption` in `body-muted` and the value is `body-strong` in `body`. Emphasising the label is correct only inside an editable form, where the label is the instruction. A read-only screen never shows input-only markers such as "필수".

**The Weight Budget.** Weight 600 is spent on titles and values. On a screen whose text is mostly weight 600, weight has stopped signalling anything; calendar day numbers, weekday headers, axis labels and routine metadata are weight 400. As a check, weight 600 should cover roughly a quarter to a third of a screen's visible characters, not most of them.

**The Size Step Rule.** Two elements at different levels of the hierarchy differ by at least one full step of the ramp and usually by a colour tier as well. A 1px difference is not a level.

**The Sentence Floor.** Anything the user has to read as a sentence is at least `caption` (14px). `fine-print` (12px) is for metadata a glance can take in: a date, a count, a unit, a badge.

### Recommended use

- `{typography.display-xl}`: the hero headline, through the fluid clamp only.
- `{typography.display-md}`: the page title — list, detail, form, and error pages alike.
- `{typography.tagline}`: section titles, and the pull quote of a one-line review.
- `{typography.body-strong}`: card and row titles; the value in a label/value pair.
- `{typography.body}`: diary entries, descriptions, and input text.
- `{typography.caption}` / `{typography.caption-strong}`: helper text, labels, buttons, navigation links.
- `{typography.fine-print}`: date, district, counts, tags, footer and system notes.

---

## 5. Layout

### Content model

The interface uses three page frames, plus one width reserved for media:

- **Text frame — `content-text`, 760px:** every form and wizard, and the text column inside a reading page.
- **Standard frame — `content-standard`, 1080px:** detail and reading pages (a record, an inspection area, a property) and admin tables.
- **Shell frame — `content-shell`, 1240px:** lists, catalogs, the calendar, and the home timeline. It equals the header capsule's cap, so the content's edges line up with the chrome above it.
- **Wide media — `content-wide`, 1440px:** full-bleed photographs only. It is never a page frame.

Long diary text should not span the full viewport. Images may use the standard or wide container.

**The Page Frame Rule.** A page declares one of the three frames by its template type and adds no width of its own. Moving between two pages of the same type must not move the title. Concretely:

- The page title's left edge is the frame's left edge. Nothing indents it.
- A page's first line sits `layout.page-top` (32px) below the sticky header. Where a page has a breadcrumb, the breadcrumb is that first line and the title follows it at a fixed gap; a page does not add its own top padding.
- Page-level actions sit on the title's row, right-aligned to the frame.
- A feature section does not replace the global navigation with its own. Section-level navigation, where a feature needs it, is a second row beneath the global header.

**How it is implemented.** `src/app/shells/page-frame.ts` maps each desktop route to `text`, `standard` or `shell` by its template type, and `MainDesktopShell` stamps the result on `<main>` as `data-frame`. One rule set in `src/styles/components-pc.css` turns that attribute into a width (`--frame-text`, `--frame-standard`, `--frame-shell`), a top offset (`--page-top`) and a gutter (`--page-gutter-mobile`, `--page-gutter-tablet`, `--page-gutter-desktop`). A page cannot ask for a fourth width. The guard is `src/styles/__tests__/page-frame.test.ts`.

**The one unframed route.** `/main/house` returns no frame and its `<main>` carries no `data-frame`. Its section backgrounds, data-as-of strip and sticky bar run full-bleed, which a framed `<main>` would clip. It still obeys the rule: `src/domains/house/styles/house.css` sizes `.house-wrap` from `--frame-shell` and the page gutter and applies `--page-top`. It renders the global header; its own section bar is a second, opaque row that sticks beneath it, as the rule above requires.

The audit that introduced this rule measured eight different content widths (760 to 1280px), ten different title left edges, and eight different title top positions across fourteen desktop routes.

### Section rhythm

Sections stack directly with no decorative gap between their backgrounds:

1. Warm Paper hero
2. Pure White or Soft Pink record section
3. Optional Ink editorial section
4. Warm Paper continuation
5. Soft Pink footer

The surface change acts as the divider.

### Whitespace

- Standard section padding: 80px
- Large hero padding: 112px top
- Card padding: 24px
- Major content gap: 32–48px
- Mobile section padding: 48px
- Avoid filling every empty area with stickers, shapes, or illustrations.

### Record feed

The primary outing feed is single-column by default because it is a personal chronological journal.

A two-column layout may be used only for image-led archive browsing on desktop. Record detail pages remain single-column and reading-focused.

---

## 6. Elevation and Depth

The interface is mostly flat.

The interface is flat where content lives. Depth is spent in exactly two places: on photographs, and on the navigation chrome that floats above the page.

### Allowed elevation

- **No shadow:** sections, cards, buttons, text, and any surface that holds a record.
- **Hairline:** utility cards, inputs, chips, and subtle separators.
- **Image resting shadow:** large hero photographs or printed-photo-style images resting on a surface.
- **Floating shadow:** fixed add button, floating filter bar, or modal.
- **Seoul Glass:** floating navigation chrome only. See below.

### Seoul Glass (navigation chrome)

Seoul Glass is a deliberate, named material, not a default. It is the one place the interface is allowed to look like an object rather than a page.

It is composed of:

- A plain backdrop blur of at least 12px, declared both as `-webkit-backdrop-filter` and as unprefixed `backdrop-filter` (the bottom tab bar and desktop header use `blur(14px)` with `saturate()`)
- A custom SVG refraction filter (`feTurbulence` + `feDisplacementMap`) defined in `src/components/LiquidGlassFilter.tsx` and mounted once globally in `src/app/AppRoot.tsx`. It is layered on as an enhancement: the same blur with `url(#slcnLiquidGlass)` appended, declared only inside `@supports (backdrop-filter: url(#slcnLiquidGlass))`, in a rule of its own
- A fallback fill, `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))`, that raises the base fill to 90% Warm Paper where no backdrop blur exists
- Warm Paper at roughly 42–50% opacity as the base fill
- A 1px `rgba(255, 255, 255, 0.55)` rim
- A glass highlight and ambient pair: `inset 0 1px 1px rgba(255,255,255,0.7)`, `inset 0 -2px 3px rgba(255,255,255,0.3)`, `0 8px 26px rgba(197,142,163,0.16)`

**Why the refraction is not in the base rule.** The first composition was a single declaration, `backdrop-filter: blur(3px) saturate(1.5) url(#slcnLiquidGlass)`, with a `-webkit-` twin that omitted the `url()`. The production minifier (Lightning CSS, run by Tailwind's Vite plugin) deleted the unprefixed declaration when one rule carried both a `url()` variant and a `-webkit-` variant, so production Chrome computed `backdrop-filter: none` while `pnpm dev` looked correct. A plain blur in the base rule is not deleted; the refraction lives in its own `@supports` block, where it is never in the same rule as the plain blur. `src/styles/__tests__/glass-legibility.test.ts` runs against the raw stylesheets and fails any glass surface whose `url(#slcnLiquidGlass)` appears outside that block, or which lacks a plain unprefixed and a `-webkit-` blur of at least 12px in its base rule. It does not check the 90% fallback fill.

**Approved surfaces, and only these:** desktop app header, mobile top bar, mobile bottom tab bar, and the profile popover.

**Why it is scoped this way:** the material earns its cost by separating "the app" from "the record". Chrome floats and refracts; content sits flat on paper. Applying Seoul Glass to a card, a section, a hero, or any surface that holds a photograph destroys that separation and is a defect, not a variation.

**The Glass Legibility Rule.** Glass may show that something is passing beneath it; it may not let that something be read. If a word of body text can be read through a bar while it scrolls underneath, the bar's own labels are competing with it and the material is too thin. Two things are therefore required of every Seoul Glass surface that text scrolls under:

- A real backdrop blur of at least 12px, in every engine, declared as a plain `blur()` in the surface's base rule. The refraction layer is an enhancement added on top of that blur, never a substitute for it, so an engine which rejects the `url()` reference still blurs.
- A fallback fill of at least 85% opacity wherever `backdrop-filter` is unsupported or computes to `none`.

The mobile top bar (85% fill, `saturate(180%) blur(20px)`) is the reference. The bottom tab bar and desktop header meet the rule through the structure above. Verify by reading `getComputedStyle(element).backdropFilter` in Chrome and in Safari — a declared filter that computes to `none` is not a filter — and by scrolling body text under each bar.

### Rules

- Never add a drop shadow to ordinary record cards.
- Never use block shadows.
- Never use thick black component borders.
- Do not use irregular blob borders.
- Do not simulate depth with overlapping decorative shapes.
- Never apply Seoul Glass, its inset highlights, or its ambient shadow to a content surface.
- Do not lift cards on hover with a shadow or a `translateY`. Hover changes the hairline or the icon, nothing more.
- Prefer surface color, spacing, blur, and image composition.

---

## 7. Shapes

### Radius grammar

- `6px`: calendar event bubbles.
- `8px`: compact utility controls.
- `12px`: single-line text fields.
- `18px`: textareas, standard cards.
- `24px`: featured cards, hero images, modals, empty states.
- `9999px`: buttons, chips, search, circular controls.
- `0px`: full-width sections.

### Rules

- Shapes are geometric and consistent.
- Do not use wobbly borders.
- Do not randomize border radii.
- Do not rotate cards or metadata.
- Do not use blobs as default containers.
- Full-width editorial sections remain rectangular.

---

## 8. Components

### 8.1 App Header

*→ `src/components/layout/DesktopHeader.tsx`, `src/components/layout/NavigationMoreMenu.tsx`, `src/components/layout/MobileTopBar.tsx`*

The header is a compact, sticky, floating capsule rendered in Seoul Glass (Section 6). It is not a full-bleed bar; it sits inset from the viewport edges so the page reads as paper passing underneath it.

- Minimum height: 62px (`3.875rem`)
- Width: full width minus a small inset, capped at `77.5rem`, centered
- Corner radius: `2.5rem` (capsule)
- Material: Seoul Glass — see Section 6 for the exact composition
- No bottom separator; the capsule's own rim replaces the hairline
- Left: project logo and wordmark
- Between: the primary destinations, then a "더보기" menu for the rest (§10). The menu is a plain, opaque surface, not Seoul Glass: it holds links, and nothing scrolls beneath it
- Right: profile and account actions
- Mobile: the top bar keeps the logo and uses the same material; secondary actions collapse into one menu
- Mobile: the top bar's title is the current destination's canonical name (§10), derived from the one navigation list, or the record's own name on a detail screen; the authoring screens share title constants (`*-titles.ts`) with their desktop `<h1>`. It is the page title: the body does not repeat the same words directly beneath it. Keep a real `<h1>` for assistive technology, visually hidden where the top bar already shows it.

The logo should be rendered from the supplied asset at a maximum height of 28px.

**The logo must be visible in both themes.** It has to clear 3:1 against the surface it sits on. The supplied mark is black and all but disappears on the dark theme's surfaces. Because the mark may not be recoloured, filtered, or boxed (§1), the dark theme needs a supplied light variant of the asset; until one exists this is a known gap (§17), not something to patch with a CSS filter.

### 8.2 Home Timeline

*→ `src/pages/shared/HomeHubPage.tsx`, `src/domains/home/`*

The home surface is one chronological timeline, not a grid of destinations and not a single featured hero. Upcoming schedules sit at the top, a hairline marks today, and past records run below it newest-first. Outings, trips, and schedules share the one spine; they are never split into parallel blocks.

Structure of the timeline:

- A narrow date rail on the left carries the day and weekday. It is the spine that makes the surface read as time rather than as a menu.
- Each entry is one row: date rail, then content.
- **Schedule entry:** title, time, location. No image.
- **Outing entry:** outing name leads, with its kind and one description line. The uploaded outing graphic is a title mark, not a photograph — render it small at its own aspect ratio and never scale it up to fill a frame.
- **Travel entry:** the cover photograph leads at full column width, with title, region, duration, and the one-line review beneath it.

The travel photograph is the only large image on the surface, and it is the only element that receives the image-resting shadow. That asymmetry is the hierarchy: most rows are quiet type, and a photograph interrupts them. Giving every entry an equal frame destroys it.

Spacing is deliberately uneven — text rows sit close together, and a travel entry takes generous room above and below. Never normalize the intervals into one repeated value.

Navigation does not belong here. The desktop header and the mobile bottom tab bar already carry every destination; repeating them as cards on the home surface is duplication, not orientation.

Empty regions become the next action, never a decorative placeholder: no upcoming schedule offers planning one, and an empty history offers the first record.

An empty region also gives up its space. When there are no records, the hero does not keep its headline, its height, and its whitespace around a single sentence; the region collapses to the compact empty state (§8.9) and whatever does have data moves up to lead the surface. The controls that operate on records — search, filter tabs — are hidden while there is nothing for them to act on, and a tab row with a single option is never shown.

Numbers on this surface are values (§4 The Value Leads Rule). A count or a day total such as "만난 지 737일째" is set with the numeral in Primary at a size above its unit, not as one muted caption line.

The primary action of a region is a button. Underlined text links are for moving between places, and no more than one of them belongs to a region.

### 8.3 Outing Card

*→ `src/domains/trip/components/TripCard.tsx`*

Standard chronological archive card.

- White surface
- 18px radius
- 1px soft hairline
- No shadow
- One image, title, date, neighborhood, and short excerpt
- Metadata uses pill chips sparingly
- Entire card may be clickable, but visible actions should remain minimal

Hover on pointer devices may slightly increase image scale or darken the hairline. Do not lift the whole card with a large shadow.

### 8.4 Featured Outing Card

*→ `src/domains/trip/components/TripCard.tsx` (extended variant — not yet implemented)*

Used for a particularly meaningful record.

- Larger image
- 24px radius
- 32px padding
- No border when placed on a contrasting section
- More whitespace than a standard card
- At most one featured card per section

### 8.5 Buttons

*→ `src/components/ui/Button.tsx`, `src/components/ui/button-class-name.ts`; filled Danger in `src/components/ui/ConfirmDialog.tsx` and `ErrorState.tsx`*

#### Primary

- Seoul Pink background
- Ink text
- Full pill radius
- Minimum 44px height
- Press state: `scale(0.96)`
- Focus state: 2px `focus-ring` outline (`{colors.accent-muted}`, not Seoul Pink — see §3)

#### Secondary

- White background
- Ink text
- 1px hairline
- Full pill radius

#### Utility

- Ink background
- White text
- 8px radius
- Used only for compact administrative actions

#### Ghost

- Transparent background, Ink text, no border
- Full pill radius, 44px minimum height
- Used for cancel, back, and any action that has to be present without competing with the primary

#### Danger

- `{colors.error}` `#C53030` background
- `{colors.error-on}` (white) text
- Full pill radius
- Used only for the confirming action inside a confirmation dialog (delete, discard) and for retry-after-failure
- White-on-fill measures 5.47:1, clearing the 4.5:1 text minimum — see §3

#### Danger, quiet

- Transparent background, `{colors.error}` text (`#C53030` on light surfaces measures 4.70–5.47:1; the dark theme's `#FF6B6B` measures 5.36–6.21:1), no border
- Full pill radius, 44px minimum height
- The destructive entry point on a page, a form, or a row: "삭제", "이 임장 삭제", "로그아웃"
- Opens a confirmation dialog; the filled Danger button lives there

#### Action hierarchy

**The One Primary Rule.** A view has one Primary button. It is the action the view exists for — save on a form, add on a list. If nothing on a view is Primary-filled, the view has no stated purpose; if two things are, it has two.

**The Quiet Danger Rule.** A destructive action never outranks the primary. On a page or form it is Danger-quiet, placed apart from the primary and from the edit action — at the far end of the action row or inside an overflow menu — and it always confirms. A filled red button beside an outlined save button inverts the hierarchy and invites the wrong click.

A destructive action has one appearance everywhere. Plain Ink text is not a destructive style: a delete that looks like an ordinary link gives no warning.

Do not use hover tilt, sticker movement, or block shadows.

Every focusable control — every button variant, every input, every card and link that receives keyboard focus — uses the same `focus-ring` token via the global `:focus-visible` rule. Component-level `:focus-visible` overrides exist only to change offset or radius, never to substitute a different colour.

### 8.6 Chips

*→ inline usage in `src/domains/trip/components/TripCard.tsx`, `TripListSection.tsx`, and calendar legend*

Chips represent filters or concise metadata such as:

- 종로구
- 성수
- 야경
- 전시
- 혼자
- 비 오는 날

Use Soft Pink for neutral metadata and Seoul Pink for selected state.

Do not turn every metadata field into a chip. A record should normally show no more than three visible chips.

### 8.7 Inputs

*→ `src/components/ui/TextField.tsx` (also `TextareaField`), `src/components/ui/SearchField.tsx`, `src/components/ui/FileDropzone.tsx`, `src/components/ui/RequiredMark.tsx`, `src/styles/form-layout.css`*

Inputs are quiet, white, and rounded.

- Search uses a pill shape. Every search field in the app is this one component, with its leading icon; a search field is never a bare underline with a caption.
- Text fields use 12px radius.
- Textareas use 18px radius.
- Border is a 1px hairline.
- Input text is `{typography.body}` (16px). A smaller size makes iOS Safari zoom the page on focus.
- A textarea grows with its content (`field-sizing: content`, or a script where that is unsupported) from a minimum that shows the field's purpose: about six lines for a memo, four for a list of points. Long text is never read through a three-line window with its own scrollbar. A field that can hold a sentence is a textarea, not a single-line input that clips it.
- A clear or reveal control inside a field appears only when it has something to act on, and carries a 44px hit area (§13).
- Focus uses the `focus-ring` outline (§3, §8.5).
- Do not fill the entire input pink on focus.
- Error states use `{colors.error}` (`#C53030`, on-fill `{colors.error-on}`, subtle surface `{colors.error-surface}`), the verified semantic error triad defined separately from the brand palette (§3).

Checkbox, radio, number, colour, date, and time controls are specified separately in §8.14 Form Controls — they stay native inputs rather than the text-field treatment above.

### 8.8 Floating Add Button

*→ not yet implemented (admin-only FAB, planned)*

The add-record action may use a circular floating button.

- 56px
- Seoul Pink background
- Ink icon
- Soft floating shadow
- Fixed to the lower-right safe area
- Icon stroke should match the rest of the UI, not a thick hand-drawn style

### 8.9 Empty State

*→ `src/components/ui/EmptyState.tsx` (`EmptyState`, and `EmptyNote` for an inline absence inside a region)*

Use a calm text-led empty state. Every empty region in the app is this one component.

- Soft neutral or Soft Pink surface
- 24px radius
- Sized to its content: one sentence and one action. It does not reserve the height of the content it replaces
- Heading in `{typography.body-strong}`; it is never as large as the page title above it
- Optional small illustration or supplied logo mark
- One primary action

**The Absent Content Rules.**

- **One action, once.** The empty state's action is the only copy of that action in view. A list does not show "새 여행 기록하기" in its toolbar and again in the empty card beneath it.
- **No tools for nothing.** Search, filters, sort and tabs are hidden while the collection they operate on is empty.
- **No placeholder in a data slot.** A sentence such as "한줄평을 아직 쓰지 않았습니다." is never rendered where the content would go, in the content's own type and colour. An absent field is omitted (§8.16).
- **Loading, empty and failed are three different states.** "준비 중이에요" for data that failed to load is a failure and gets the failure treatment and a retry. When several regions of one screen fail for the same reason, they report it once at the top of the screen, not once per region.

Avoid animated blobs.

### 8.10 Modal

*→ `src/components/ui/Modal.tsx`*

- White surface
- 24px radius
- Restrained shadow
- Clear title and one primary action
- On mobile, may become a bottom sheet with 24px top radius

### 8.11 Calendar Toolbar

*→ `src/domains/calendar/components/CalendarToolbar.tsx`, `src/domains/calendar/utils/calendar-chip-color.ts`*

The toolbar provides navigation, view switching, and calendar management for both month and week views.

Structure (2 rows on desktop, at most 3 on mobile):

1. Title row: current month/year title (`{typography.display-md}`) with Previous / Today / Next beside it; on the right, the SegmentedControl for month ↔ week (see 8.13) and the "일정 추가" primary button. On mobile this row may wrap once: title and navigation, then view switch and add.
2. Legend row: calendar color-dot chips, then a "관리" text-link at the end of the row.

The toolbar exists to get out of the grid's way. On mobile the grid, or the week's day strip, starts within the top third of the screen; a toolbar that stacks into four or five rows has failed that test. "캘린더 관리" is a link in the legend row, never a full-width bordered bar — an empty bar with a label at one end reads as an input.

The add action follows one pattern across the app: a Primary button on the title row. A list that uses a floating add button instead (§8.8) does so on mobile only, and then every list does.

Each calendar chip shows a filled color dot (the calendar's assigned color) and the calendar name. Selected chip uses the calendar's own color as background, with Ink or white text, whichever reads better against that color (`calendar-chip-color.ts`; a color that is not a hex value, or that neither reaches 4.5:1 against, keeps the calendar's own text color). A fixed `{colors.on-dark}` fails on the default Seoul Pink, which takes Ink, while a dark calendar color takes white. Unselected uses `{colors.surface-soft}` background with `{colors.ink}` text.

### 8.12 Calendar Grid

*→ `src/domains/calendar/components/CalendarMonthView.tsx`, `CalendarWeekView.tsx`, `CalendarTimelineView.tsx`*

Built on FullCalendar. Apply design tokens via CSS overrides only; do not alter the library's DOM structure.

- Background: `{colors.canvas-pure}`
- Day header row (요일): `{colors.canvas}` background, `{typography.caption}` at weight 400 in `{colors.body-secondary}`
- Day numbers: weight 400. Weight 600 is reserved for today and days that hold an event (§4 The Weight Budget). A grid in which every numeral is bold has no emphasis left for the days that matter. A "selected day" is not expressible over FullCalendar's DOM without altering it, so the rule carries no selected-day emphasis; the emphasis for days that hold an event is a `:has(.fc-daygrid-event)` rule over the day frame.
- Cell borders: `1px solid {colors.divider-soft}`
- Today cell: `{colors.surface-soft}` background highlight
- The whole day cell is the hit target, not the numeral inside it (the numeral's `::after` is stretched over the day frame)
- Week view time axis: `{typography.fine-print}`, weight 400, `{colors.body-muted}`. The axis is scaffolding and must be the quietest text in the grid, never the loudest
- Week view: each date is stated once, in its column header. It is not repeated in the all-day row or in the first time slot
- Week view: an hour is about 44px tall (two 22px slots), the grid opens an hour before the current time when the week holds today, otherwise an hour before the week's earliest timed event, otherwise in the morning, and today's column carries a current-time line (`nowIndicator`)
- Event bubble: `{colors.primary}` (or calendar-assigned color), `{rounded.xs}` radius, `{colors.ink}` text (Seoul Pink is too light for white text — see Section 3 Contrast), `{typography.fine-print}`
- Maximum 3 events per cell in month view; "+N more" overflow link in `{typography.caption}`
- On event click: open CalendarEventModal (Section 8.10 Modal spec)

### 8.13 Segmented Control

*→ `src/components/ui/SegmentedControl.tsx`, `src/components/ui/ThemeChoice.tsx` (the theme switch, which takes its active look from the same CSS)*

A visually grouped set of options where exactly one is active at a time (radio group pattern).

- Outer container: `{colors.surface-muted}` background, `{rounded.pill}`, 4px inner padding
- Active segment: `{colors.primary}` background, `{colors.on-primary}` text at weight 600, `{rounded.pill}`, 160ms transition
- Inactive segment: `{colors.body-secondary}` text at weight 400, transparent background
- Typography: `{typography.caption}`
- Minimum visible height: 36px; 44px hit area on touch devices (§13)

The active segment was previously a `canvas-pure` thumb on the `surface-muted` track. That pair measures 1.14:1 in the light theme and 1.05:1 in the dark theme, so on the calendar the selected view could not be told from the other. The pink thumb is the pattern the profile's theme switch already uses; there is one segmented control, and both places render it.

Use for: calendar month ↔ week switch, the theme switch, any two- or three-option toggle where a dropdown would be excessive.

### 8.14 Form Controls (Checkbox, Radio, Number, Colour, Date, Time)

*→ `src/components/ui/RadioGroup.tsx`, `src/domains/calendar/components/CalendarEventModal.tsx`, `CalendarManageModal.tsx`, `src/domains/trip/components/TripRegisterStepBasic.tsx`, `src/domains/travel/components/TravelRegisterForm.tsx`*

These sit alongside §8.7 Inputs but stay native `<input>` elements — no custom-widget rebuild. Each is restyled in place with box-model properties, `appearance`, and vendor pseudo-elements on the real control, so native keyboard behavior, screen-reader semantics, and `:checked` / `:disabled` / `:indeterminate` state are untouched.

#### Checkbox and radio

- Box: `20px` square (checkbox) or circle (radio), 1px hairline border, `{colors.canvas-pure}` background, `appearance: none`.
- This engine only honors author border/background/radius on `type="checkbox"`/`type="radio"` once `appearance: none` is set — verified against the rendered element, not assumed — and `accent-color` paints nothing once appearance is none. So the checked mark (a checkmark for checkbox, a dot for radio) is hand-drawn with a `::before` pseudo-element in `{colors.ink}`, scaled in on `:checked`. That mark is the non-colour pairing required by §13; colour is never the only signal.
- Checked/indeterminate fill: `{colors.primary}` background and border, ink mark on top — the same fill-with-ink-mark logic as a primary button (§8.5).
- Checkbox radius: `{rounded.sm}`. Radio radius: `{rounded.full}` (a circle).
- Indeterminate checkbox: same pink fill, a horizontal ink dash instead of a check.
- Disabled: `0.6` opacity, `not-allowed` cursor.
- Focus uses the global `focus-ring` `:focus-visible` outline (§3, §8.5) — no component override; it is unaffected by `appearance: none`.
- The clickable label wraps the control and carries the 44px touch target (§10); the raw input itself does not need to be inflated.

#### Number

- Field body matches a text field (§8.7): hairline border, `{rounded.md}`, `{colors.canvas-pure}`.
- The native step (spin) buttons are hidden so the control reads like its text-field siblings; Up/Down arrow-key stepping is a built-in behavior of `type="number"` and keeps working without the visible buttons.

#### Colour

- Rendered as a small swatch button: `1px` hairline border, `{rounded.sm}`, pointer cursor.
- The inner platform swatch is trimmed flush to the border radius — no nested OS chrome.
- Pair each colour input with its hex value in an adjacent text field (already the pattern in `CalendarManageModal`) so the selection is never colour-only.

#### Date and time

- Field body matches a text field (§8.7) via the shared `.slcn-field__input` class — no separate treatment needed for the border, radius, or background.
- The native picker-indicator icon gets a pointer cursor and a `{colors.surface-soft}` hover/focus mark so it reads as part of the field rather than a bare OS icon. This is a WebKit-only enhancement (Chrome, Safari, Edge); Firefox does not expose an equivalent pseudo-element and falls back to its own picker icon.

### 8.15 Form Layout

*→ `src/components/ui/FormActionBar.tsx`, `src/components/ui/StepIndicator.tsx`, `src/components/ui/RequiredMark.tsx`, `src/styles/form-layout.css`; assembled in `src/domains/trip/components/TripRegisterWizard.tsx`, `src/domains/travel/components/TravelRegisterForm.tsx`, `src/domains/inspection/components/`*

Every authoring screen — register, edit, wizard — is assembled from the same parts. A user who has filled in one form should recognise the next.

- **Frame.** `content-text` (760px), centred (§5, §15.4 The Form Column Rule). Fields fill the frame; a field is not narrower than its card.
- **Shell.** On mobile every authoring screen uses the detail shell: back control in the top bar, no bottom tab bar. A tab bar floating over a form's fields and beside its save button is a defect.
- **Step indicator.** One component (`{components.step-indicator}`) for every multi-step form: numbered steps joined by a connector line. It shows progress and is not styled as a row of buttons or tabs unless the steps really are freely navigable.
- **Label.** `{components.form-label}`: `caption-strong` (14px / 600) in Ink. A label is never the smallest text on the form. A group label names what its options are — a group whose options are people is not labelled "유형".
- **Required mark.** `*` in `{colors.accent-muted}`, the same in every form. Optional sections are labelled as optional, or collapsed, rather than left to be inferred.
- **Helper text.** At most one line per field, `caption` in `body-secondary`, and only where the field cannot be understood without it. Explanations do not accumulate under every field.
- **File dropzone.** One appearance everywhere. Where a form has two, the required one is visibly larger than the optional one.
- **Choice questions are choice controls.** A question whose answer is one of a known set (있음 / 없음, 예 / 아니오) is a RadioGroup or SegmentedControl, never a free-text field.
- **Action bar.** `{components.form-action-bar}`: Ghost "취소" on the left, Primary save on the right, Danger-quiet delete apart from both (§8.5). It is opaque. When it is sticky, the form reserves bottom padding equal to its height so the last field is never underneath it.
- **Save state.** Whether there are unsaved changes is shown beside the save button, in words ("변경 사항 있음", "저장됨"). It is not a 12px caption elsewhere on the page, and a record that is already saved does not open with "아직 저장되지 않았습니다".
- **Button labels say what happens.** A save button is labelled "저장". A state change such as completing or reopening a record is its own control, not folded into the save label.
- **Long forms.** A form longer than about three screens is divided into collapsible sections with a per-section completion count ("4 / 4"), and its action bar is sticky.
- **Required fields must be answerable.** A field is required only if every record has a value for it. When users type "없음" to get past a required field, the requirement is wrong, and that placeholder will surface as content elsewhere (§8.16).

### 8.16 Data Display

*→ detail and list screens: `src/pages/main/Inspection*Page.tsx`, `src/domains/inspection/components/`, `src/domains/geo/components/VisitRouteSection.tsx`; rules in `src/domains/inspection/utils/property-title.ts` (title chain), `revisit-intent.ts` (status wording), `area-summary.ts` (counts and "작성 중"); home values in `src/domains/home/components/HomeValue.tsx`*

Read-only screens present data the user already entered. Their job is retrieval, so the entered values lead and everything else recedes.

**Label and value.** `{components.data-row}`: the label is `caption` in `body-muted`; the value is `body-strong` in Ink (§4 The Value Leads Rule). A single-line pair is 48–56px tall. Group headings are `tagline`, visibly larger than the labels beneath them, and may stick to the top while their group scrolls.

**List rows.** A row leads with the name of the thing — the area, the property, the record. Counts, statuses and dates follow as labelled metadata. A count is never the first or largest element of a row.

**Status.** A status is a labelled chip with one wording across the app. The revisit intent is **살고싶어 / 고민 / 안살아 / 미정**, defined once in `revisit-intent.ts` and read by the filter, the form, the badges and the summaries; the same state is not "다시 임장하고 싶음" in a filter, "살고싶어" in a form and "조금 더 고민" on a badge. A bare glyph such as `!` is not a status.

**The Absent Value Rule.**

- A field with no value is omitted. Where the row has to stay for alignment, it shows `—` in `body-muted`.
- A zero is not headline data. "0회" is not set as the leading numeral of a row; a count of zero is omitted or stated in a muted meta line.
- A placeholder is never a title. When the field a title is built from is empty, or holds a stand-in such as "없음", the title falls back along a defined chain (unit → building name → complex name → area name) rather than rendering the stand-in at title size. No inspection endpoint returns a building name today, so in practice the chain runs unit → complex → area; the stored value is left untouched and only the display falls back.
- An absence is stated once per region. Five rows that each say "위치 미지정", followed by a sentence and a count saying the same, are one fact reported seven times; the region reports it once and offers the action that fixes it.
- "없음" as an answer and "no answer" are different things and do not look alike. The answer is a value; the absence is `—`.

**Summaries agree with their detail.** A count shown on a list ("임장 0회", "매물 0건") and the content of the detail screen behind it describe the same data. If records in a draft or incomplete state are excluded from a count, the summary says so ("작성 중 임장 1건") instead of reporting that nothing exists. The figure comes from the API's `incompleteSummary`, not from the client.

**Long prose.** Text the user wrote at length is shown in summary-first order: the one-line review, then pros and cons, then the full memo. A memo longer than about six lines is truncated with a "더 보기" control. Where several people write into one record, each author's text is a separate field with the author as its heading, not a convention typed into a shared textarea.

**Repetition.** A value is stated once. A star row, the number beside it, and "4 / 5" are one value shown three times.

---

## 9. Photography and Media

Photography carries the emotional identity of the project.

### Image principles

- Prefer real outing photographs over decorative graphics.
- Use consistent aspect ratios within the same list.
- Use 16:9 for wide editorial images.
- Use 4:5 or 3:4 for mobile hero art direction.
- Use 1:1 only for compact archive tiles.
- Use responsive `srcset` and lazy loading.
- Load the above-fold hero eagerly.
- Preserve image color; do not apply heavy pink overlays.
- Avoid decorative gradients over images.
- Use a dark overlay only when text must be placed directly on photography.

### Image hierarchy

One image should lead each record. Secondary photographs belong in a gallery below the main text, not in a collage around the title.

### Map Images

*→ `src/domains/trip/components/TripDetailSection.tsx`, `TripMapSwitcher.tsx`*

The trip detail view displays map screenshots captured from Kakao Maps. These are not editorial photographs and require different treatment.

- Display the image as-is. No pink overlays, color filters, or gradient overlays.
- Width: 100% of the card container; constrain with `max-height` to prevent vertical overflow.
- Radius: `{rounded.lg}` (image inside a card)
- Loading state: Skeleton placeholder that holds the same dimensions as the image area.

Map Switcher (displayed only when two maps exist):

- Two pill buttons placed side by side (e.g., "지도 1" / "지도 2")
- Active: `{colors.primary}` background, `{colors.on-primary}` text
- Inactive: button-secondary style (`{colors.canvas-pure}` background, 1px hairline border)
- Minimum height: 44px (touch target)

---

## 10. Navigation

### Destinations

There is one list of destinations, with one name and one order, and both devices render it. The list lives in `src/components/layout/navigation-items.ts`; the desktop header, the mobile tab bar, the "더보기" menu and the mobile top bar's title all derive from it.

| Order | Name | Route segment | Placement |
|---|---|---|---|
| 1 | 홈 | (index) | Primary |
| 2 | 여행 | `travel` | Primary |
| 3 | 나들이 | `map` | Primary |
| 4 | 임장 | `inspection` | Primary |
| 5 | 달력 | `calendar` | Primary |
| 6 | 신발 추천 | `shoesRecom` | More |
| 7 | 내집찾기 | `house` | More |

**The One Navigation Rule.**

- **One order.** Desktop header and mobile tab bar list the primary destinations in the order above. They do not differ from each other.
- **One set.** The tab bar shows the same items on every screen. It does not gain or lose an item between the home screen and the rest.
- **Six slots.** The mobile tab bar has six slots: the five Primary destinations, then "더보기", which opens the rest. A destination beyond those does not get a seventh tab; it goes under "더보기".
- **Everything is reachable from the chrome.** A destination under "More" is reachable from the navigation on both devices — a "더보기" menu in the desktop header, the "더보기" tab on mobile. A link at the bottom of the home page is not navigation.
- **You are here.** Every screen marks its destination as current in the navigation, including destinations under "More" (the "더보기" entry is marked — on 신발 추천, on a shoe's detail screen, and on 내집찾기). No screen leaves the navigation with nothing selected, except the profile and login screens, which are not destinations.
- **One name.** A destination is called the same thing in the navigation, the mobile top bar, the page title, and any link that points to it. "신발 기록", "신발 추천", "신발" and "서울 촌놈's 신발 추천" are one destination and take one name. The page title is the destination's name without a brand prefix.
- **The global navigation persists.** A feature may add its own second-row navigation; it may not replace the global one (§5).

Which destinations are Primary and which sit under More is a product decision recorded in the table. The table as written keeps the five destinations both devices already share as Primary.

### Desktop

- Sticky translucent app header
- Project logo on the left
- Primary navigation centered or right-aligned, then a "더보기" menu for the remaining destinations. The menu (`NavigationMoreMenu.tsx`) is a plain, opaque surface rather than Seoul Glass
- Search and add action kept visible
- Keep total navigation items small

### Mobile

- Logo remains in the header
- A fixed bottom tab bar carries the five primary destinations and "더보기", rendered in Seoul Glass as a floating pill inset from the screen edges
- The scroll container must reserve bottom padding equal to the tab bar height plus the safe-area inset, so no content ever rests underneath it at the end of the scroll
- While content scrolls beneath the bar it must not be readable through it (§6 The Glass Legibility Rule)
- A floating add button, sheet handle, or any other fixed element sits above the tab bar, never behind it, and the list reserves room so the button does not cover the last row
- Authoring screens (register, edit) use the detail shell and have no tab bar (§8.15)
- One add action remains visible
- Archive filters move into a menu or bottom sheet
- Maintain 44px touch targets
- Tab bar labels are `{typography.fine-print}` (12px), never smaller
- Do not shrink text links below readable sizes
- A breadcrumb shows only its immediate parent ("‹ 홍제·홍은동"); the full trail is for desktop

---

## 11. Interaction and Motion

Motion is subtle and functional.

### Allowed motion

- Button press: scale to 0.96
- Image hover: scale up to 1.02 within an overflow-hidden frame
- Section entrance: opacity and translateY of no more than 12px
- Page transition: short fade or horizontal slide
- Modal: fade plus slight scale
- Filter bar: soft slide from bottom

### Timing

- Fast: 160ms
- Default: 240ms
- Page: 360ms
- Easing: `cubic-bezier(0.2, 0, 0, 1)`

### Reduced motion

Respect `prefers-reduced-motion`. Remove scaling, parallax, and page slides when reduced motion is enabled.

### Prohibited motion

- Random rotation
- Continuous blob pulsation
- Card wobble
- Page-turn simulation
- Large bounce
- Decorative parallax behind text

---

## 12. Responsive Behavior

### Breakpoints

- Small phone: ≤ 419px
- Phone: 420–640px
- Tablet: 641–833px
- Small desktop: 834–1068px
- Desktop: 1069–1440px
- Wide desktop: ≥ 1441px

### Hero typography

The hero headline is one fluid value, `clamp(28px, 3.4vw, 40px)` — 40px on desktop down to 28px on a small phone. It has no fixed per-breakpoint sizes, and no other text in the app is fluid. Every other size comes from the six-step ramp (§4) unchanged at every breakpoint.

### Section spacing

- Desktop: 80–112px
- Tablet: 64–80px
- Phone: 48px

### Archive grid

- Wide desktop: optional 2 columns
- Desktop: 2 columns only for visual archive mode
- Tablet and below: 1 column
- Record detail: always 1 column

### Images

Use art-directed crops rather than merely shrinking a wide desktop image into a narrow mobile viewport.

---

## 13. Accessibility

- Minimum touch target: 44 × 44px.
- **The Hit Area Rule.** The 44px minimum is about the area that responds, not the area that is drawn. A control may look smaller — a 36px segmented control, a 34px avatar, a 20px star, a one-line text link — provided padding or a pseudo-element extends its hit area to 44 × 44px on touch devices. Small targets that sit side by side keep at least 8px between their hit areas. The extension is scoped to touch (`@media (max-width: 640px), (pointer: coarse)`) so desktop density is unchanged, and it is done with a transparent `::after` over the control, listed in `src/styles/hit-area.css` and `components-common.css` and guarded by `src/styles/__tests__/hit-area.test.ts`; the control's own box still measures its drawn size, so check it with `elementFromPoint`, not `getBoundingClientRect`. The controls most often found below the minimum are the ones nobody thinks of as buttons: the profile avatar, the back control, breadcrumb links, inline "보기" links, rating stars, filter chips, and the clear control inside a field.
- A row or card that leads somewhere is clickable as a whole. A 12px text link is never the only way to act on a row.
- Maintain visible keyboard focus. The focus ring appears on `:focus-visible` only, so opening a menu with the pointer does not ring its first item as though it were selected.
- Every screen has exactly one `<h1>`, and heading levels do not skip. A screen whose only large text is a logo or a button label has no title for assistive technology.
- The focus indicator (outline, or a component's `:focus-visible` box-shadow ring) must use `{colors.focus-ring}` in light mode and `{colors.focus-ring-dark}` in dark mode, never `{colors.primary}` or `{colors.primary-focus}` directly — both fail the WCAG 1.4.11 3:1 non-text minimum on every light surface (§3). A component may change offset or radius; it may not substitute a different colour.
- Do not rely on Pink alone to communicate state.
- Pair selected state with an icon, text label, border, or weight change.
- Verify color contrast for Ink on Seoul Pink.
- Do not use white text on Seoul Pink unless contrast has been independently verified.
- Destructive/danger actions use `{colors.error}` fill with `{colors.error-on}` text (5.47:1) — not the brand pink, not the previous unverified `#D64545` (4.38:1, failed AA).
- All images require meaningful alt text or an empty alt attribute when decorative.
- Date and location metadata should remain available to screen readers.
- Modal focus must be trapped and returned to the trigger on close. Focus should
  enter on the safe action, never the destructive one.

**The Visible Control Rule.** When a native input is hidden so a styled element
can stand in for it, the focus ring belongs on the element the user can see, not
on the input that legitimately holds focus. Two controls got this wrong at once:
the file dropzone's input is clipped to 1×1, so its ring was clipped away with
it and the 1146×150 drop target it represents drew nothing; the radio's ring
outlined the 20×20 native circle rather than the pill-shaped label that is the
real target. Both now draw on the visible element via `:has(… :focus-visible)`.
Where that selector carries the ring, suppress the input's own ring only inside
`@supports selector(:has(*))`, so a browser without `:has()` keeps the small
indicator instead of losing focus visibility entirely. Audit test: tab to every
control and confirm the outlined box matches the box you would click.

---

## 14. Do's and Don'ts

### Do

- Let photographs and diary writing dominate the screen.
- Use Warm Paper as the primary background.
- Use Seoul Pink as the single brand accent.
- Use body text at 16px with generous line-height.
- Give each screen one focal element, and let the value lead its label.
- Use the three text colour tiers to separate what is read from what is glanced at.
- Keep one navigation, one page frame per template type, and one name per destination.
- Use full-width surface shifts to separate major sections.
- Use 18–24px radii for cards and media.
- Use pill shapes for clear actions and filters.
- Reserve shadows for photographs, floating controls, and modals.
- Use the supplied logo asset without alteration.
- Keep the chronological record view calm and single-column.

### Don't

- Do not use thick black borders.
- Do not use irregular blob cards.
- Do not rotate dates, labels, or cards.
- Do not create scrapbook-style overlaps.
- Do not use block shadows.
- Do not use decorative gradients.
- Do not add a second accent color.
- Do not use handwriting fonts for core UI.
- Do not turn every section into a card.
- Do not place many small images around a headline.
- Do not imitate another company's logo, product copy, or proprietary brand assets.
- Do not substitute a generated logo for the supplied project logo.
- Do not set a font size that is not on the six-step ramp, or separate two levels by 1px.
- Do not make a label louder than the value it labels on a read-only screen.
- Do not render "없음", "0", or a placeholder sentence where content belongs.
- Do not fill a delete button, or style a delete as plain text.
- Do not let text be read through navigation chrome.
- Do not put a tab bar on a form.

---

## 15. Page Templates

### 15.1 Home / Latest Record

1. Sticky app header
2. Featured outing hero
3. Recent outings section
4. Neighborhood or theme filters
5. Optional dark editorial quote section
6. Archive CTA
7. Footer

### 15.2 Archive

1. Header
2. Page title and short description
3. Search input
4. Filter chips
5. Chronological record list
6. Pagination or incremental loading
7. Floating add action

### 15.3 Record Detail

1. Header
2. Date and neighborhood
3. Large title
4. Lead sentence
5. Hero photograph
6. Diary body in a 760px text column
7. Supporting photo gallery
8. Tags and map/location metadata
9. Previous/next record navigation
10. Footer

### 15.4 Trip Register (Wizard)

*→ `src/domains/trip/components/TripRegisterWizard.tsx`*

1. Compact page header (main device only)
2. Step indicator: ① 기본 정보 → ② 지도 정보 → ③ 퀴즈 정보
   - Completed steps: `{colors.primary}` (Seoul Pink)
   - Current step: `{colors.ink}` text (bold)
   - Upcoming steps: `{colors.body-muted}`
   - Connector lines: `{colors.divider-soft}`
   - Token reference: `{components.step-indicator}`
   - Completed steps additionally use `{colors.accent-muted}` for the label,
     not raw Seoul Pink: pink as TEXT on the pale complete-state fill does not
     clear 4.5:1. See section 3.
3. Restored-draft notice (only when a `sessionStorage` draft was recovered):
   quiet `{colors.surface-muted}` bar naming which picked files could not be
   restored, with "이어서 쓰기" and a quieter "새로 쓰기" that discards.
4. Step content (conditional on current step). Every field below is required
   unless marked optional; the full inventory matters because this screen is
   the sole authoring surface for a trip record:
   - Step 1 (기본 정보): trip type RadioGroup (아영 / 일권) + date TextField +
     나들이 이름 TextField + logo image FileDropzone
   - Step 2 (지도 정보): 지도 1 FileDropzone + 드라이브 링크 TextField, plus an
     optional second map revealed by "2번 지도 추가하기" which adds 지도 2
     FileDropzone and the 버튼 1 / 버튼 2 TextFields that become the map
     switcher's tab labels on the detail screen
   - Step 3 (퀴즈 정보): 퀴즈 제목 + three to six 보기 options + 정답 선택
     RadioGroup + 정답 제목 / 정답 텍스트 / 오답 제목 / 오답 텍스트
   - Each FileDropzone shows the chosen file as a thumbnail, name and size with
     a clear control, and accepts a real drag-and-drop, not only a picker.
5. Error alert (visible only on submission error; semantic error color).
   Submit failures surface Korean guidance mapped from the API error, never the
   raw developer message.
6. Actions row:
   - Cancel ("취소", button-ghost, left-aligned): leaves the flow, and opens a
     ConfirmDialog first whenever the form has unsaved input
   - Previous button (button-secondary, visible on steps 2 and 3 only)
   - Next / Save button (button-primary; label: "다음" on steps 1–2, "저장" on step 3)

**The Form Column Rule.** The wizard caps its column at `{layout.content-text}`
(760px) and centres it. A single-line text input stretched to a 1440px shell reads
as an unfinished page, not a generous one; the list and detail siblings keep the
full width because their content is images.

### 15.5 Login

*→ `src/pages/shared/LoginPage.tsx`*

1. PublicShell (page background: `{colors.canvas}`)
2. Single centered column, max-width 400px
3. Logo (supplied asset, maxHeight 28px; it must be visible on the card in both themes — §8.1)
4. Page title (`{typography.display-md}`), a real `<h1>`. The wordmark alone is not a title
5. ID TextField
6. Password TextField (type="password") with a show/hide control, the same control the profile's identity check uses
7. Login button-primary (full width)
8. Error message (semantic error color, `{typography.caption}`)

A field's clear control is shown only once the field has a value (§8.7).

### 15.6 Calendar

*→ `src/pages/main/CalendarMonthPage.tsx`, `CalendarWeekPage.tsx`*
*→ `src/domains/calendar/components/CalendarSection.tsx`*

1. MainDesktopShell / MainMobileShell
2. CalendarToolbar (see 8.11):
   - Heading: eyebrow + month/year title
   - Controls: previous / today / next + SegmentedControl (월|주) + add-event button
   - Legend: per-calendar color chips + manage link
3. Calendar Grid surface (see 8.12):
   - Month view: 6-week × 7-day grid
   - Week view: 7-column timeline
4. Loading: Skeleton covering the entire grid area
5. Empty state: no active calendars message
6. CalendarEventModal on event click (Section 8.10 Modal)
7. CalendarManageModal on legend "관리" click (Section 8.10 Modal)

### 15.7 Shoes Catalog

*→ `src/pages/main/ShoesCatalogPage.tsx`*
*→ `src/domains/shoes/components/ShoesCatalogSection.tsx`*

1. MainDesktopShell / MainMobileShell
2. Page title (`{typography.display-md}`), set like every other page title — not inside its own tinted box — with an optional one-line description
3. Brand navigation: brand name anchor links in pill chip style
4. Brand sections (repeated per brand):
   - Brand heading (`{typography.tagline}`)
   - Shoe card grid: 3 columns (desktop), 1 column (mobile). Cards in a row are the same height; the image frame has a fixed `aspect-ratio` (4 / 3) and the shoe fills about 80% of it, so names and prices line up across the row
   - Each ShoeCard: image + shoe name (`{typography.body-strong}`) + description + price (`{typography.body}`). The brand is stated by the section heading and is not repeated on each card. The whole card is the link; there is no separate "상세 보기" text
5. Price notice card (muted tone, `{typography.caption}`)
6. Empty state: no shoes message

### 15.8 Shoe Detail

*→ `src/pages/main/ShoeDetailPage.tsx`*
*→ `src/domains/shoes/components/ShoeDetailSection.tsx`*

1. MainDesktopShell / MainMobileShell
2. Back link (main device only, text-link style)
3. Hero section (two-column on desktop, stacked on mobile):
   - Left: shoe image (`{elevation.image-resting}` shadow, `{rounded.xl}`)
   - Right: brand eyebrow + shoe name (`{typography.display-md}`) + description + price (`{typography.body-strong}`) + a "구매하러 가기 ↗" Primary button, rendered only when the shoe has a `purchaseUrl` (no shoe has one yet, so no button appears today), + spec list. The right column is as tall as its content; it is not a bordered card stretched to the image's height
   - The purchase link is a button, and there is no notice card above the hero. A notice telling the user to click the photo is not an affordance; the photo is not a link
   - On mobile the name and price are visible without scrolling past the photo
4. Video panel (only when video content is available):
   - Section eyebrow + title
   - `<video>` element (controls, muted, loop, playsInline) or external link button
5. Reviews section:
   - Section eyebrow + title
   - Review card grid, 2–3 columns on desktop: image + caption text, entire card is an external link and says so with a `↗` mark. A review is not a full-width card holding a thumbnail and one line
6. Not found fallback: muted card + error message + "카탈로그로 돌아가기" button

---

## 16. Implementation Rules

1. Reference design tokens instead of repeating literal values.
2. Build one component at a time.
3. Keep the logo as a replaceable asset path.
4. Use semantic HTML before visual wrappers.
5. Do not encode random rotation or irregular radii into reusable components.
6. Keep animations optional and reduction-aware.
7. Validate mobile layouts before adding desktop-only decoration.
8. Prefer CSS surface changes over additional divider elements.
9. Use a real semantic error/success palette for form feedback; do not misuse brand pink.
10. Treat user photographs and writing as content, not decoration.

---

## 17. Known Gaps

- The exact logo dimensions and clear-space requirements depend on the supplied logo file.
- Map styling is not specified.
- Dark mode is **active**. Its values live in the `colors-dark` block above and are applied by redefining the light token names inside a single `:root[data-theme="dark"]` rule, so no component branches on the theme. The gate this entry previously described — the sweep of hardcoded, non-token colours that a theme switch cannot reach — is substantially complete, but four raw literals remain outside `src/styles/tokens.css` and this entry previously claimed, wrongly, that none did: `#f793c2` as the pink-mesh gradient end in `utilities.css`, and `#fe9fc8` three times as the `--slcn-event-color` fallback in `components-common.css` and `components-mobile.css`. All four are fallbacks or gradient endpoints rather than themed surfaces, so nothing renders untokenised today, but they are literals and should either be tokenised or named here as sanctioned exceptions. The theme is resolved in JS (including the `system` case) and stamped onto `<html data-theme>`, with a blocking pre-paint script in `index.html` so a dark preference does not flash light on load. Photographs and user-supplied calendar colours are deliberately unthemed: they are content, not chrome.
- The four off-ramp font-size literals and the three home-hub `clamp()` sizes this section used to list are resolved: `src/styles` holds no literal font size except the hero clamp (`clamp(1.75rem, 3.4vw, 2.5rem)`, which is `clamp(28px, 3.4vw, 40px)` in rem), and `src/styles/__tests__/type-ramp.test.ts` guards the six-step ramp.
- **The 2026-11-16 audit: closed on 2026-11-17.** The audit's gaps between this document and the app were implemented in ten steps; the spec no longer leads the app. In one line each:
  - **Text tiers (§3):** `--color-body-secondary` added, dark `--color-body-muted` is `#989094`, the two alias tokens removed.
  - **Type ramp and weight (§4):** six sizes, five tokens removed, `--text-body` 16px, `strong`, `b` and `th` at `--weight-strong`.
  - **Seoul Glass (§6):** plain 12px-or-more blur in every glass base rule, refraction only inside `@supports`, 90% fallback fill.
  - **Navigation (§10):** one list, one order; the mobile tab bar has six slots and the desktop header has a "더보기" menu.
  - **Titles (§8.1):** the mobile top bar names the destination; one `<h1>` per screen.
  - **Page frame (§5):** three frames set from `page-frame.ts`; `/main/house` is the one unframed route.
  - **Buttons (§8.5):** `danger-quiet` on every destructive entry point.
  - **Forms (§8.15):** detail shell on mobile, shared `FormActionBar`, `StepIndicator`, `RequiredMark`, `FileDropzone`, `SearchField`; 16px inputs and growing textareas.
  - **Data display (§8.16):** Value Leads, the Absent Value Rule, the title fallback chain, one revisit-intent wording, "작성 중" from `incompleteSummary`.
  - **Empty states and home (§8.9, §8.2):** compact `EmptyState`, one action once, home collapses with no records.
  - **Calendar (§8.11–§8.13):** pink active segment, a two-row toolbar, the weight budget, a week view that states each date once.
  - **Hit areas (§13):** touch-scoped 44px targets in `src/styles/hit-area.css`.
  - **Login (§15.5):** a visible `<h1>`, reveal and clear controls only with text.
  - **Shoes (§15.7, §15.8):** three-column catalog with a fixed image aspect, detail notice card removed, purchase button conditional.

  The evidence is the guard tests under `src/styles/__tests__/` and `src/test/regression/__tests__/`, not a re-run of the rendered audit. **What remains open**, and where it lives:
  - **Dark-theme logo.** No light variant of the logo asset (`src/assets/img/SLCN.webp`) has been supplied (§8.1).
  - **Shoe `purchaseUrl`.** `src/domains/shoes/data/shoes-data.ts` has no `purchaseUrl` for any shoe, so the detail screen's Primary button never renders (§15.8).
  - **Inspection counts (backend).** Whether `InspectionArea.visitCount` and `totalPropertyCount` count completed visits only, and whether `topProperty` ignores visits that are not completed, is unconfirmed. The client states the difference as "작성 중 임장 N건" from `incompleteSummary` but cannot tell whether the counts are right (§8.16, Summaries agree with their detail).
  - **Visit edit Primary.** The visit edit form autosaves (`src/domains/inspection/components/InspectionVisitEditSection.tsx`), so its Primary button toggles completion ("지금 상태로 완료 시도" / "완료 해제하고 수정") instead of saying "저장". §8.15 "Button labels say what happens" is not met there.
  - **Outing register back control.** The top-bar back arrow on `/map/register` goes through `DetailMobileShell.tsx` straight to its `backHref`, without the dirty-form confirmation that the form's own "취소" opens in `TripRegisterWizard.tsx`.
  - **Single-line fields that hold prose (§8.7).** The travel day editor's per-place memo (`src/domains/travel/components/TravelDayEditor.tsx`) is an `<input type="text">`, and inspection `TEXT` answers (`src/domains/inspection/components/register/PropertyAnswerFields.tsx`) render as a single-line `TextField`.
  - **Login dimensions (§15.5).** The login logo is 72px and the card caps at 440px (`.slcn-login-page` in `components-common.css`); the spec says a 28px logo in a 400px column.
  - **House finder header height.** `--house-global-header: 6rem` in `src/domains/house/styles/house.css` is a constant that stands in for the global header's height and must be changed by hand whenever that header changes.
  - **House finder 평형 hint.** "지도·공부 레퍼런스에 적용" is hidden at desktop widths and shown only at 720px and below (`house.css`), so the toggle's scope is stated on mobile only.
  - **Mobile week view weight.** The audit measured about 54% of the mobile week view's text at weight 600. The weight rules in §8.12 were applied, but the view has not been re-measured, so the audit figure is the last observation.
  - **Route-level findings not acted on.** Some entries in the route documents were outside the ten steps: the 질문 관리 button beside the primary action on the area list (INSP-08), the house finder's rise and fall colours (HOUSE-03), the outing register's "유형" label (TREG2-01), the locked-card treatment on the outing list (TRIP-01), the area memo order and "더 보기" (AREA-01), the property edit's required unit field (PEDIT-01), the not-found page's device routing and single exit (NF-03, NF-04), and the footer's "© 2024" and `http://` link (G-16). Each is marked "남음" in its document under `docs/uiux_improvememt/`.
  - **Not rendered, so not audited:** travel detail and edit with real data, outing detail with real data (behind its quiz), profile edit (behind the password check), steps two and three of both wizards, every modal, all error, loading, hover and focus states, and real devices (touch, safe areas, the on-screen keyboard).
- Photo gallery behavior and image ordering rules require product-level decisions.
- Record privacy, export, backup, and deletion flows are outside the visual design scope.
