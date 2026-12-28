---
name: w1ll-design
description: Design, implement, or review websites, apps, dashboards, and UI components. Use for mobile usability, visual hierarchy, typography, color, motion, and requests to polish a screen or make generic UI feel specific to the product. Includes browser checks for layout and interaction.
---

# W1LL Design

A person opening the screen should recognize the product, see what matters, and be able to predict what a tap will do. Start with one real task in one concrete situation. For example, a traveler on a platform needs the departure track before the booking reference.

## Decide what can change

- **Review.** Reproduce the problem at the size where it occurs. Rank findings by mistakes or time lost. For each, give the smallest fix and a way to verify it. Leave the product untouched for a review request.
- **Polish.** Read project guidance and capture the current state. Reuse existing components, design tokens, and vocabulary. Preserve the approved structure. Fixing a dialog that opens twice fits this scope. Combining two different steps needs agreement unless requested. Continue with unrelated fixes while a decision is open.
- **New work.** Find the primary task, a representative piece of content, and the moment the user most needs help. Study a comparable flow if available. Borrow a useful relationship, such as putting the total next to the purchase button. Keep the product's own identity and respect ownership of editorial material.

Compare two neighboring screens if they exist. Use the same control and behavior for the same task. Let content drive variations, such as a 4:5 portrait or a 16:9 video. A home page may need one strong image and a clear claim. A catalog needs comparable results. A queue should reveal the next case. A form should explain consequences at the point of choice. A tool can open directly on the work.

## Build the hierarchy

1. **Start with content.** Try a long name, a missing value, and a real exception. Use clearly marked fixtures when needed. Find something that could only belong to this product and give it room on the first screen.
2. **Check in grayscale.** Can you find the priority, see which elements belong together, and identify what is clickable? Align headings, text starts, numbers, and action edges. Space groups farther apart than their members. Try space before a rule and a rule before a box. A card earns its place when the content can be moved or acted on as a unit.
3. **Edit twice.** Remove repetition in the copy. Render again and try removing redundant metrics, icons, colored borders, and secondary actions. Keep anything that changes a decision, explains risk, or helps recovery. Preserve necessary filters, labels, and instructions. Name the result of an action, for example “Download invoice” or “Save changes”.
4. **Make exceptions easy to find.** Label a late delivery explicitly. Keep routine status quiet. A status column is useful when comparing statuses is the task. Coloring every row can hide the one that needs attention.

On a dashboard, each metric should answer a distinct question. Put the period and unit beside the value and name the comparison behind any change. Distinguish missing data from zero. Check the chart and figures against the same source. Keep metric definitions intact during visual work.

For lists, dashboards, dialogs, or a screen that feels generic, read the [two case studies](references/case-studies.md). Watch for details that need to come back after simplification.

## Give color a job

Start with the product's own photography and material. Use three roles as a rough guide to visual weight.

| Role | Starting point | Application |
| --- | --- | --- |
| Surface | 65–80% | A lightly tinted neutral scale. Raise a surface by one step. Try OKLCH chroma below 0.015 for the base. Reserve white for surfaces where it helps. |
| Ink | 15–30% | Deep neutral text, everyday buttons, selected tabs, and quiet text actions. Sample secondary text against its actual background. |
| Accent | Under 5% | A scarce signal. Keep at most one filled accent action in view, including sticky bars. Some screens need none. |

Status colors and data series need a consistent meaning and a second cue such as a label, position, shape, or pattern. When starting without a brand palette, test three combinations on real content before writing CSS. Record the values, roles, and limits internally. Show the strongest option unless alternatives were requested. Try warm paper for reading, cool stone for figures, or tinted graphite for dark workspaces. Check all supported themes.

- Measure contrast on the rendered background in relevant states. Aim for 12:1 for primary text and 5:1 for secondary text. Keep at least 4.5:1 for regular text including button labels, and 3:1 for large text, essential boundaries, icons, and focus indicators.
- Use one working typeface and optionally one display face. Start with six sizes or fewer. Try 16–17 px body text with 1.5–1.6 line height and 45–75 characters per line where space allows. Try 1.05–1.2 line height and slightly tighter tracking for large headings. Keep body tracking natural. Use sentence case. Check accents, local scripts, and wrapping. Right-align numeric columns with tabular figures.
- Where no system exists, try spacing of 4, 8, 12, 16, 24, 32, 48, 64, and 96 px. Keep two or three corner radii. For nested surfaces start with the outer radius minus the inset, clamped to zero. Check by eye.
- Choose sharp photographs, stills, or accurate diagrams. Crop for the subject, serve appropriate resolutions, and inspect on a phone. Keep portrait series consistent. Use monochrome partner marks only where permitted. Skip generic stock imagery and invented faces as decoration. Match icon family, stroke, and optical size.

## Make the interaction predictable

- Show real content or the main function on the first mobile screen. Keep navigation and the way back recognizable. Place the primary action near what it affects. Move secondary choices into details when that helps the task.
- Use one real link across a row with one destination. Use buttons for actions. Give multiple destinations separate controls with specific names such as “Cancel booking”. Preserve text selection. Aim for at least 44 × 44 CSS px for mobile touch targets. Make important actions discoverable without hover.
- Keep one active dialog layer. Try inline search in a guest field or a step with a Back control. Preserve input and scroll position. Move focus inside on open and restore it on close. Escape dismisses the innermost open choice first.
- Show a press immediately with an active state, perhaps a 100–150 ms tone change. Commit on normal activation so a drag away can cancel. Preserve keyboard support and visible focus. “Saving…” should fit without changing the button width.
- Reserve space for images, fonts, numbers, and messages. During initial loading use a quiet, nonfocusable skeleton matching final geometry. Mark busy regions for assistive technology. Keep useful data during refresh and show its age. Show an empty state only after a valid empty response. Make failures recoverable without losing work.
- Move menus from their trigger and back. Allow interruptions. Try a 150–250 ms ease-out or a critically damped spring around 0.3–0.4 seconds. Reserve overshoot for gestures with momentum. Use translucency only when it clarifies layering and preserves contrast.
- Keep resting surfaces still. An arrow might move 4 px, an image scale to 1.03, or an entrance travel 8–12 px in at most 500 ms. Limit scroll effects to one subtle detail. Respect reduced motion, reduced transparency, and increased contrast. Remove travel, zoom, and springs for reduced motion.

## Inspect the result

For implementation work, use a real browser. For screenshot feedback, distinguish visible issues from behavior that needs a running interface.

1. Compare before and after with the same data and state. Open full-resolution captures at 390 and 1440 CSS px. Inspect the first viewport, then each section. Check 375 px and both sides of actual breakpoints. Eliminate unintended page-level horizontal scrolling. A wide table can have its own clearly signaled scroll area.
2. Complete the main task by touch and keyboard. Check hover, focus, press feedback, menus, selection, empty results, errors, and long text where relevant. Try slow loading and refresh. Check that focus and the target under a finger stay put. Test going back.
3. Measure what looks wrong. Use the [browser measurement guide](references/measurement.md) for edges, touch targets, or movement between states. Fix the highest-impact issue and inspect the same area again. Stop when further edits are a matter of taste.
4. Report what people can now see or do more easily, the checks actually run, and any remaining problems. Name any state you could not reach. Geometry alone cannot establish visual quality.
