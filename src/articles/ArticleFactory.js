/**
 * Creates a new, standardized article object.
 *
 * @param {string} title
 * @param {string} content
 * @param {string} category
 * @returns {object} Database-ready article object
 */
export function createArticle(title, content, category, rating = 3.7) {
  // Get a localized timestamp for consistency
  const now = new Date().toLocaleString();

  return {
    title: title,
    content: content,
    category: category,

    // Default properties and timestamps
    createdAt: now,
    updatedAt: now,
    rating: rating,
  };
}
