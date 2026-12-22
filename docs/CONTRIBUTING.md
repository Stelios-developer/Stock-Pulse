# Contributing to StockPulse ULTIMATE

Thanks for wanting to contribute! Here's everything you need.

## How to Contribute

StockPulse has no build step, so contributions are straightforward:

1. Fork the repository
2. Make your changes in the matching feature folder under `app/`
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

- Keep each feature's code in its own folder under `app/`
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
