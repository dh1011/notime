/**
 * Content script to extract page text
 * Runs in the context of the web page
 */

(function() {
  'use strict';

  /**
   * Extract clean text content from the page
   * @returns {{text: string, title: string, url: string}}
   */
  function extractPageContent() {
    // Get page title and URL
    const title = document.title;
    const url = window.location.href;

    // Clone the body to manipulate without affecting the page
    const bodyClone = document.body.cloneNode(true);

    // Remove script, style, nav, footer, and other non-content elements
    const selectorsToRemove = [
      'script',
      'style',
      'nav',
      'footer',
      'header.site-header',
      'aside',
      '.advertisement',
      '.ad',
      '.sidebar',
      '.navigation',
      '.menu',
      '.comments',
      'iframe'
    ];

    selectorsToRemove.forEach(selector => {
      const elements = bodyClone.querySelectorAll(selector);
      elements.forEach(el => el.remove());
    });

    // Get clean text content
    let text = bodyClone.innerText || bodyClone.textContent || '';

    // Clean up whitespace
    text = text
      .replace(/\n\s*\n\s*\n/g, '\n\n') // Remove excessive line breaks
      .replace(/[ \t]+/g, ' ') // Normalize spaces
      .trim();

    return { text, title, url };
  }

  // Listen for messages from the background script
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'extractContent') {
      try {
        const content = extractPageContent();
        sendResponse({ success: true, content });
      } catch (error) {
        sendResponse({ success: false, error: error.message });
      }
    }
    return true; // Keep the message channel open for async response
  });
})();
