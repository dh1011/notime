const DEFAULT_CONFIG = {
  apiKey: '',
  baseUrl: 'https://api.openai.com/v1',
  model: 'gpt-6-luna',
  maxChars: 30000
};

async function getConfig() {
  const config = await browser.storage.sync.get(DEFAULT_CONFIG);
  // Upgrade the former default without changing saved custom providers/models.
  if (isDefaultProvider(config.baseUrl) && config.model === 'gpt-5-mini') {
    return { ...config, model: DEFAULT_CONFIG.model };
  }
  return config;
}

function isDefaultProvider(baseUrl) {
  return baseUrl.replace(/\/$/, '') === DEFAULT_CONFIG.baseUrl;
}

function getReasoningOptions(baseUrl, model) {
  return isDefaultProvider(baseUrl) && model === DEFAULT_CONFIG.model
    ? { reasoning: { effort: 'none' } }
    : {};
}
