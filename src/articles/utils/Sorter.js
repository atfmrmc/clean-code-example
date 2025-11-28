/**
 * Sorts a list of articles based on the specified order.
 *
 * @param {Array} articles - Array of articles to sort.
 * @param {string} sortOrder - 'asc', 'desc', or 'date'.
 * @returns {Array} Array of the sorted articles.
 */
export function sort(articles, sortOrder) {
  
  const list = [...articles];

  if (sortOrder === "asc") {
    list.sort((a, b) => {
      if (a.title < b.title) return -1;
      if (a.title > b.title) return 1;
      return 0;
    });
  } else if (sortOrder === "desc") {
    list.sort((a, b) => {
      if (a.title > b.title) return -1;
      if (a.title < b.title) return 1;
      return 0;
    });
  } else if (sortOrder === "date") {
    list.sort((a, b) => {
      return new Date(a.updatedAt) - new Date(b.updatedAt);
    });
  }

  return list;
}
