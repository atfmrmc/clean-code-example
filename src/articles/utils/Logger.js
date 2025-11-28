/**
 * Logs a report of the articles and statistics to the console.
 *
 * @param {string} category - The category filter used (or 'ALL').
 * @param {object} stats - The statistics object.
 * @param {Array} articles - The list of articles to log.
 */
export function logReport(category, stats, articles) {
  // Displays a global report of the articles and statistics 
  console.log("=== REPORT ===");
  console.log("Catégorie :", category);
  console.log("Nb articles :", stats["count"]);
  console.log("Note moyenne :", stats["averageRating"]);

  // Displays each article in list
  for (let i = 0; i < articles.length; i++) {
    const title = articles[i].title;
    const contentPreview = articles[i].content
      ? articles[i].content.substring(0, 20)
      : "";
    console.log(` * ${title} -> ${contentPreview}`);
  }
}
