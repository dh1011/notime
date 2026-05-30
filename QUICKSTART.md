# Quick Start Guide

## 1. Check Icons

The required extension icons are included in the `icons/` directory.

## 2. Load Extension in Firefox

1. Open Firefox
2. Navigate to: `about:debugging#/runtime/this-firefox`
3. Click **"Load Temporary Add-on..."**
4. Navigate to this directory and select `manifest.json`
5. The extension icon should appear in your toolbar

## 3. Configure API Key

1. Click the extension icon in the toolbar
2. Click **"⚙️ Settings"** at the bottom
3. Enter your OpenAI API key
   - Get one at: https://platform.openai.com/api-keys
4. (Optional) Adjust other settings:
   - Base URL (for other OpenAI-compatible APIs)
   - Model name (default: gpt-5-mini, also supports gpt-5.2, gpt-5, etc.)
   - Max characters (default: 30000)
5. Click **"Save Settings"**
6. Click **"Test Connection"** to verify it works

## 4. Use the Extension

1. Navigate to any webpage (try a Wikipedia article)
2. Click the extension icon
3. Click **"Summarize This Page"**
4. Wait a few seconds
5. Read the one-sentence summary!

## Troubleshooting

### Extension won't load
- Make sure you selected `manifest.json` file
- Check that all files are present
- Verify icons exist in the `icons/` directory

### "API key not configured"
- Go to Settings and enter your API key
- Make sure to click "Save Settings"

### Summary fails
- Check your API key is valid
- Try clicking "Test Connection" in Settings
- Check the browser console for errors (F12)

### Content truncated warning
- This is normal for very long pages
- Increase "Max Characters" in Settings if needed
- Be aware of your API's token limits

## Using with Other APIs

**Note**: This extension now uses the OpenAI Responses API (`/v1/responses` endpoint). Your API provider must support this newer format.

### OpenAI (Official)
```
Base URL: https://api.openai.com/v1
Model: gpt-5-mini (or gpt-5.2, gpt-5, etc.)
API Key: <your-openai-api-key>
```

### Custom OpenAI-Compatible API
```
Base URL: <your-api-url>
Model: <your-model-name>
API Key: <your-api-key>
```

**Important**: Make sure your custom API endpoint supports the Responses API format (`/v1/responses`), not just the legacy Chat Completions API (`/v1/chat/completions`).

## Next Steps

- Try it on different types of pages
- Adjust the model in settings for different quality/speed tradeoffs
- Read the full README.md for more details

## Support

If you encounter issues:
1. Check the browser console (F12) for errors
2. Verify your API configuration in Settings
3. Try the "Test Connection" button
4. Check that your API key has sufficient credits/quota
