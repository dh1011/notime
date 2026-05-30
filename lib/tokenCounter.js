/**
 * Token estimation and content truncation utilities
 * Rough estimate: 1 token ≈ 4 characters
 */

/**
 * Estimate the number of tokens in a text string
 * @param {string} text - The text to estimate
 * @returns {number} Estimated token count
 */
export function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / 4);
}

/**
 * Truncate content to fit within character limit
 * Keeps first 60% and last 40% to preserve context and recent content
 * @param {string} text - The text to truncate
 * @param {number} maxChars - Maximum characters allowed
 * @returns {{text: string, wasTruncated: boolean}} Truncated text and truncation flag
 */
export function truncateContent(text, maxChars) {
  if (!text || text.length <= maxChars) {
    return { text, wasTruncated: false };
  }

  const truncationMarker = '\n\n... [content truncated] ...\n\n';
  const markerLength = truncationMarker.length;
  const availableChars = maxChars - markerLength;

  // Keep 60% from start, 40% from end
  const startChars = Math.floor(availableChars * 0.6);
  const endChars = Math.floor(availableChars * 0.4);

  const startText = text.substring(0, startChars);
  const endText = text.substring(text.length - endChars);

  return {
    text: startText + truncationMarker + endText,
    wasTruncated: true
  };
}
