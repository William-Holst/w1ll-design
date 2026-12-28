# W1LL Design

A mobile-first design skill for coding agents. It helps an agent decide what to keep, what to simplify, and how to verify the result in a browser.

For example, when a dashboard jumps during refresh, the skill asks the agent to keep the last valid values visible, reserve space for the new ones, and compare the position of the controls before and after. The [measurement helper](references/measurement.md) can quantify the shift.

## Install

With Node.js and the [skills CLI](https://github.com/vercel-labs/skills), run this from your project and choose your agent.

```sh
npx skills add William-Holst/w1ll-design
```

For manual installation, copy [SKILL.md](SKILL.md), `references/`, and `scripts/` together into a folder named `w1ll-design` in your agent's skills directory. The instructions work on their own. The optional helper runs in an existing browser test.

## Try it

> Use w1ll-design to review the booking flow at 390 and 1440 px. Show where a traveler could pick the wrong date. Leave the code unchanged.

> Use w1ll-design to polish the invoice list within the existing layout. Preserve filters and keyboard navigation. Test a long company name, an empty result, and a failed refresh.

[Read the skill](SKILL.md) · [Study two examples](references/case-studies.md) · [Measure a screen](references/measurement.md)
