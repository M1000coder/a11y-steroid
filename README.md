# A11y Steroid

![A11y Steroid hero](assets/hero.svg)

**Your brand colour may be failing WCAG. Find out, and get a colour that passes.**

> Proof: exact contrast maths, one-click replacement colours that pass, an ARIA checklist score and a heading-order audit of pasted HTML.
> **Try it: open `index.html`, enter your text/background colours, apply the fix.**

Check WCAG colour contrast, get accessible palette fixes, work an ARIA checklist, and audit heading order in pasted HTML.

## Problem

Accessibility problems like low contrast, skipped heading levels and missing labels are easy to ship and hard to spot by eye, while full audit suites are heavy for a quick check.

## Result

A fast, honest checker: exact contrast maths, concrete replacement colours that pass, a practical checklist with a score, and a heading audit you can paste markup into.

## Try it

1. Open `index.html` in any modern browser — no build step, no server, no account.
2. Click **Load sample** to see realistic example data immediately.
3. Change the controls, watch the result update live, then copy or download the output.
4. Use **Export JSON** for a backup and **Import JSON** to restore it on another device.

## Features

- WCAG contrast ratio and verdicts
- One-click accessible colour fixes
- ARIA and semantics checklist
- Heading-order audit for pasted HTML

## How it works

Enter foreground and background colours to get the ratio and AA/AAA verdicts for normal and large text. If it fails, apply a suggested fix. Paste HTML to audit its heading outline, and tick the checklist as you verify each item in your project.

Your work is saved automatically in browser local storage on this device. Nothing is sent anywhere. The pure calculation engine lives in the page itself and is exercised directly by the test suite, so the numbers you see are the numbers that are tested.

## Tests

```bash
node tests/test.js
```

All tests must pass with a green summary line.

## Honest limits

Contrast and heading order are only part of accessibility. This tool cannot judge focus visibility in your app, meaningful alt text quality, or screen-reader announcements — test those manually.
