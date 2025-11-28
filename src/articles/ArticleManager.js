import { createArticle } from "./ArticleFactory.js";
import { calculateStats } from "./utils/Stats.js";
import { sort } from "./utils/Sorter.js";
import { logReport } from "./utils/Logger.js";

/**
 * ArticleManager class
 * 
 * @class ArticleManager
 * @param {Array} initialArticles - Array of articles to initialize the database.
 */
export class ArticleManager {
  constructor(initialArticles = []) {
    this.db = initialArticles; // The database

    // Properties used for chaining/query building
    this.currentResultSet = [];
    this.categoryFilter = null;
    this.sortOrder = null;
  }

  /**
   * Creates a new article and adds it to the database.
   * Usage: manager.create('title', 'content', 'category');
   *
   * @param {string} title - The title of the article.
   * @param {string} content - The content of the article.
   * @param {string} category - The category of the article.
   * @param {number} rating - The rating of the article.
   * @returns {Object} The newly created article object.
   */
  create(title, content, category, rating) {
    const newArticle = createArticle(title, content, category, rating);
    this.db.push(newArticle);
    return newArticle; // Return the new article object
  }

  /**
   * Updates an existing article in the database.
   * Usage: manager.update('title', 'content', 'category');
   *
   * @param {string} title - The title of the article to update.
   * @param {string} content - The new content of the article.
   * @param {string} category - The new category of the article.
   * @returns {Object|null} The updated article object, or null if not found.
   */
  update(title, content, category) {
    let found = this.db.find((article) => article.title === title);
    if (found) {
      found.content = content;
      found.category = category;
      found.updatedAt = new Date().toLocaleString();
    }
    return found;
  }

  /**
   * Removes an article from the database.
   * Usage: manager.remove('title');
   *
   * @param {string} title - The title of the article to remove.
   * @returns {boolean} True if the article was removed, false otherwise.
   */
  remove(title) {
    const initialLength = this.db.length;
    this.db = this.db.filter((article) => article.title !== title);
    return this.db.length < initialLength;
  }

  /**
   * Finds all articles in the database.
   * Usage: manager.findAll().execute();
   *
   * @returns {ArticleManager} The ArticleManager instance for method chaining.
   */
  findAll() {
    this.categoryFilter = null;
    this.currentResultSet = [...this.db];
    return this;
  }

  /**
   * Starts a query chain to find articles by category.
   * Usage: manager.findByCategory('category').execute();
   *
   * @param {string} category - The category to filter by.
   * @returns {ArticleManager} The ArticleManager instance for method chaining.
   */
  findByCategory(category) {
    this.categoryFilter = category;

    this.currentResultSet = this.db.filter(
      (article) => article.category === category
    );

    return this;
  }

  /**
   * Sorts the articles in the current result set.
   * Usage: manager.findAll().sort('asc').execute();
   *
   * @param {string} order - The sorting order ('asc' or 'desc').
   * @returns {ArticleManager} The ArticleManager instance for method chaining.
   */
  sort(order) {
    this.sortOrder = order;
    this.currentResultSet = sort(this.currentResultSet, order);
    return this;
  }

  /**
   * Executes the query and returns data + stats.
   * Usage: manager.findAll().execute();
   *
   * @returns {Object} An object containing the articles, stats, and database.
   */
  execute() {
    const stats = calculateStats(this.currentResultSet);

    return {
      articles: this.currentResultSet,
      stats: stats,
      db: this.db,
    };
  }

  /**
   * Logging the final result
   * Usage: manager.findAll().log();
   *
   * @param {boolean} enableLog - Whether to enable logging.
   * @returns {ArticleManager} The ArticleManager instance for method chaining.
   */
  log(enableLog = true) {
    if (enableLog) {
      const stats = calculateStats(this.currentResultSet);
      const category = this.categoryFilter || "ALL";

      logReport(category, stats, this.currentResultSet);
    }
    return this;
  }
}
