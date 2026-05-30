/**
 * Options page script
 * Handles saving and loading settings
 */

const form = document.getElementById('settingsForm');
const saveBtn = document.getElementById('saveBtn');
const testBtn = document.getElementById('testBtn');
const messageDiv = document.getElementById('message');

const apiKeyInput = document.getElementById('apiKey');
const baseUrlInput = document.getElementById('baseUrl');
const modelInput = document.getElementById('model');
const maxCharsInput = document.getElementById('maxChars');

/**
 * Show a message to the user
 * @param {string} text - Message text
 * @param {string} type - Message type (success, error, info)
 */
function showMessage(text, type = 'info') {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  messageDiv.classList.remove('hidden');

  setTimeout(() => {
    messageDiv.classList.add('hidden');
  }, 5000);
}

/**
 * Load settings from storage
 */
async function loadSettings() {
  try {
    const settings = await browser.storage.sync.get({
      apiKey: '',
      baseUrl: 'https://api.openai.com/v1',
      model: 'gpt-5-mini',
      maxChars: 30000
    });

    apiKeyInput.value = settings.apiKey;
    baseUrlInput.value = settings.baseUrl;
    modelInput.value = settings.model;
    maxCharsInput.value = settings.maxChars;
  } catch (error) {
    showMessage('Failed to load settings: ' + error.message, 'error');
  }
}

/**
 * Save settings to storage
 */
async function saveSettings(e) {
  e.preventDefault();

  const settings = {
    apiKey: apiKeyInput.value.trim(),
    baseUrl: baseUrlInput.value.trim(),
    model: modelInput.value.trim(),
    maxChars: parseInt(maxCharsInput.value, 10)
  };

  // Validation
  if (!settings.apiKey) {
    showMessage('API key is required', 'error');
    return;
  }

  if (!settings.baseUrl) {
    showMessage('Base URL is required', 'error');
    return;
  }

  if (!settings.model) {
    showMessage('Model name is required', 'error');
    return;
  }

  if (settings.maxChars < 1000 || settings.maxChars > 100000) {
    showMessage('Max characters must be between 1000 and 100000', 'error');
    return;
  }

  try {
    saveBtn.disabled = true;
    saveBtn.textContent = 'Saving...';

    await browser.storage.sync.set(settings);
    showMessage('Settings saved successfully!', 'success');

    saveBtn.textContent = 'Save Settings';
    saveBtn.disabled = false;
  } catch (error) {
    showMessage('Failed to save settings: ' + error.message, 'error');
    saveBtn.textContent = 'Save Settings';
    saveBtn.disabled = false;
  }
}

/**
 * Test API connection using Responses API
 */
async function testConnection() {
  const apiKey = apiKeyInput.value.trim();
  const baseUrl = baseUrlInput.value.trim();
  const model = modelInput.value.trim();

  if (!apiKey || !baseUrl || !model) {
    showMessage('Please fill in all required fields first', 'error');
    return;
  }

  try {
    testBtn.disabled = true;
    testBtn.textContent = 'Testing...';

    const endpoint = `${baseUrl.replace(/\/$/, '')}/responses`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        input: 'Hi',
        max_output_tokens: 200
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.output?.[0]) {
      showMessage('Connection successful!', 'success');
    } else {
      showMessage('Unexpected response format', 'error');
    }
  } catch (error) {
    showMessage('Connection failed: ' + error.message, 'error');
  } finally {
    testBtn.textContent = 'Test Connection';
    testBtn.disabled = false;
  }
}

// Event listeners
form.addEventListener('submit', saveSettings);
testBtn.addEventListener('click', testConnection);

// Load settings on page load
loadSettings();
