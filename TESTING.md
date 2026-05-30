# Testing Checklist

Use this checklist to verify the extension works correctly.

## Initial Setup

- [ ] Confirm required extension icons exist in `icons/`
- [ ] Load extension in Firefox (`about:debugging`)
- [ ] Extension icon appears in toolbar
- [ ] No console errors on load

## Configuration

- [ ] Click extension icon to open popup
- [ ] Click "⚙️ Settings" link
- [ ] Options page opens in new tab
- [ ] Enter API key
- [ ] Enter base URL (or use default)
- [ ] Enter model name (or use default)
- [ ] Click "Save Settings"
- [ ] Success message appears
- [ ] Click "Test Connection"
- [ ] Connection test succeeds

## Basic Summarization

### Test on Wikipedia Article

- [ ] Navigate to https://en.wikipedia.org/wiki/Firefox
- [ ] Click extension icon
- [ ] Click "Summarize This Page"
- [ ] Loading spinner appears
- [ ] Summary appears within 5-10 seconds
- [ ] Summary is one clear sentence
- [ ] No errors displayed

### Test on News Article

- [ ] Navigate to any news article
- [ ] Click extension icon
- [ ] Click "Summarize This Page"
- [ ] Summary appears
- [ ] Summary is relevant to article content

### Test on Documentation Page

- [ ] Navigate to technical documentation
- [ ] Click extension icon
- [ ] Click "Summarize This Page"
- [ ] Summary appears
- [ ] Summary captures main topic

## Edge Cases

### Very Long Page

- [ ] Navigate to a very long page (e.g., long Wikipedia article)
- [ ] Summarize the page
- [ ] Check if truncation warning appears
- [ ] Verify summary still makes sense

### Empty/Short Page

- [ ] Navigate to a minimal page
- [ ] Summarize the page
- [ ] Verify it handles gracefully
- [ ] No crashes or errors

### Special Characters

- [ ] Navigate to page with special characters/Unicode
- [ ] Summarize the page
- [ ] Verify special characters are handled correctly

## Error Handling

### No API Key

- [ ] Clear API key from settings
- [ ] Try to summarize a page
- [ ] Error message: "API key not configured"
- [ ] Link to settings appears/works

### Invalid API Key

- [ ] Enter incorrect API key
- [ ] Save settings
- [ ] Try to summarize a page
- [ ] Appropriate error message appears

### Network Error

- [ ] Disconnect from internet
- [ ] Try to summarize a page
- [ ] Appropriate error message appears
- [ ] Reconnect and retry works

### Invalid Base URL

- [ ] Enter invalid URL in settings
- [ ] Try to summarize
- [ ] Appropriate error message appears

## UI/UX Testing

- [ ] Popup has correct dimensions (400px wide)
- [ ] All buttons are clickable
- [ ] Loading state shows spinner
- [ ] Success state shows summary clearly
- [ ] Error state shows error message clearly
- [ ] "Summarize Again" button works
- [ ] Settings link opens options page

## Performance

- [ ] Summarization completes in reasonable time (<10s)
- [ ] Extension doesn't slow down browser
- [ ] Memory usage is reasonable
- [ ] No memory leaks after multiple uses

## Cross-Page Testing

Test on various types of pages:
- [ ] Wikipedia articles
- [ ] News sites
- [ ] Blog posts
- [ ] Documentation sites
- [ ] E-commerce product pages
- [ ] Social media pages
- [ ] GitHub repositories

## Browser Compatibility

- [ ] Works on Firefox 109+
- [ ] Works on latest Firefox version
- [ ] Works on Firefox ESR (if applicable)

## Settings Persistence

- [ ] Save settings and close browser
- [ ] Reopen browser
- [ ] Settings are still saved
- [ ] Can summarize without re-entering API key

## Cleanup

- [ ] No console errors during any operation
- [ ] No warnings in browser console
- [ ] Extension can be removed cleanly
- [ ] No data left behind after removal (optional to test)

## Notes

Record any issues found:

```
Date: ___________
Issue: ___________
Steps to reproduce: ___________
Expected: ___________
Actual: ___________
```
