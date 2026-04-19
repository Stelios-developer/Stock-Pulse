# Contributing to StockPulse ULTIMATE

Thanks for wanting to contribute! Here's everything you need.

## How to Contribute

Since StockPulse is a single-file app, contributions are straightforward:

1. Fork the repository
2. Make your changes in `Stock-Pulse.html`
3. Test in at least one modern browser (Chrome, Firefox, or Edge)
4. Open a Pull Request describing what you changed and why

## Branch Naming

| Type | Format | Example |
|------|--------|---------|
| Feature | `feature/description` | `feature/dark-mode-toggle` |
| Bug Fix | `fix/description` | `fix/ticker-overflow` |
| Docs | `docs/description` | `docs/update-api-guide` |

## Commit Messages

```
Add: real candlestick chart rendering
Fix: alert badge not clearing on dismiss
Update: refresh interval to be configurable
Remove: unused animation class
```

## Code Standards

- Keep everything in a single file unless there's a strong reason not to
- Comment complex JavaScript logic clearly
- Test on mobile — the layout must stay responsive
- Don't add npm dependencies — zero-install is a feature, not a bug

## Reporting Issues

Open a GitHub Issue and include:
- What you expected to happen
- What actually happened
- Browser and OS version

---

*Thanks for helping make StockPulse better!*
