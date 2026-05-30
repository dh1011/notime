/**
 * Popup script
 * Handles user interactions and displays results
 */

// Get DOM elements
const initialState = document.getElementById('initialState');
const loadingState = document.getElementById('loadingState');
const successState = document.getElementById('successState');
const errorState = document.getElementById('errorState');

const summarizeBtn = document.getElementById('summarizeBtn');
const summarizeAgainBtn = document.getElementById('summarizeAgainBtn');
const retryBtn = document.getElementById('retryBtn');
const settingsLink = document.getElementById('settingsLink');

const summaryText = document.getElementById('summaryText');
const errorText = document.getElementById('errorText');
const truncationWarning = document.getElementById('truncationWarning');

async function getSummaryCacheKey(url) {
  const encodedUrl = new TextEncoder().encode(url);
  const digest = await crypto.subtle.digest('SHA-256', encodedUrl);
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return `summary:${hash}`;
}

/**
 * Show a specific state and hide others
 * @param {string} stateName - Name of the state to show
 */
function showState(stateName) {
  // Hide all states
  document.querySelectorAll('.state').forEach(state => {
    state.classList.remove('active');
  });

  // Show the requested state
  const stateElement = document.getElementById(`${stateName}State`);
  if (stateElement) {
    stateElement.classList.add('active');
  }
}

/**
 * Request summary from background script
 */
async function requestSummary() {
  try {
    showState('loading');

    // Send message to background script
    const response = await browser.runtime.sendMessage({
      action: 'summarize'
    });

    if (response.success) {
      // Show summary
      summaryText.textContent = response.summary;

      // Show truncation warning if applicable
      if (response.wasTruncated) {
        truncationWarning.classList.remove('hidden');
      } else {
        truncationWarning.classList.add('hidden');
      }

      showState('success');
    } else {
      // Show error
      errorText.textContent = response.error || 'An unknown error occurred';
      showState('error');
    }
  } catch (error) {
    console.error('Error requesting summary:', error);
    errorText.textContent = 'Failed to communicate with extension: ' + error.message;
    showState('error');
  }
}

/**
 * Open settings page
 */
function openSettings(e) {
  e.preventDefault();
  browser.runtime.openOptionsPage();
}

/**
 * Reset to initial state
 */
function resetToInitial() {
  showState('initial');
  summaryText.textContent = '';
  errorText.textContent = '';
  truncationWarning.classList.add('hidden');
}

// Event listeners
summarizeBtn.addEventListener('click', requestSummary);
summarizeAgainBtn.addEventListener('click', requestSummary);
retryBtn.addEventListener('click', requestSummary);
settingsLink.addEventListener('click', openSettings);

// Restore cached summary for the current tab if available
async function restoreCachedSummary() {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tabs[0]) return;

  const key = await getSummaryCacheKey(tabs[0].url);
  const result = await browser.storage.local.get(key);
  const cached = result[key];

  if (cached) {
    summaryText.textContent = cached.summary;
    if (cached.wasTruncated) {
      truncationWarning.classList.remove('hidden');
    }
    showState('success');
  } else {
    showState('initial');
  }
}

restoreCachedSummary();
