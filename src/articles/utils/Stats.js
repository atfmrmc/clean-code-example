/**
 * Calculates statistics for a list of articles.
 *
 * @param {Array} articles Array of articles.
 * @returns {object} An object containing 'count' and 'averageRating'.
 */
export function calculateStats(articles) {
  return {
    count: countArticles(articles),
    averageRating: calculateAverageRating(articles),
  };
}

/**
 * Counts the number of articles in a list.
 *
 * @param {Array} articles Array of articles.
 * @returns {number} The number of articles.
 */
export function countArticles(articles) {
  return articles.length;
}

/**
 * Calculates the average rating of a list of articles.
 *
 * @param {Array} articles Array of articles.
 * @returns {number} The average rating.
 */
export function calculateAverageRating(articles) {
  // If articles is empty, return 0
  if (articles.length === 0) {
    return 0;
  }

  let totalRating = 0;
  for (let i = 0; i < articles.length; i++) {
    totalRating += Number(articles[i].rating) || 0;
  }

  return totalRating / articles.length;
}
