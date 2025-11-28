import { describe, it, expect, beforeEach } from 'vitest';
import { ArticleManager } from '../ArticleManager.js';

describe('ArticleManager', () => {
  let manager;

  beforeEach(() => {
    manager = new ArticleManager();
  });

  it('should create an article with default values', () => {
    const article = manager.create('Clean Code', 'Content about code', 'Dev', 0);
    
    expect(article).toMatchObject({
      title: 'Clean Code',
      content: 'Content about code',
      category: 'Dev',
      rating: 0
    });
    expect(article.createdAt).toBeDefined();
    expect(article.updatedAt).toBeDefined();
  });

  it('should filter articles by category', () => {
    manager.create('JS Basics', '...', 'Dev');
    manager.create('Cooking 101', '...', 'Lifestyle');
    manager.create('Advanced JS', '...', 'Dev');

    const result = manager.findByCategory('Dev').execute();

    expect(result.articles).toHaveLength(2);
    expect(result.articles.map(a => a.title)).toEqual(['JS Basics', 'Advanced JS']);
    expect(result.stats.count).toBe(2);
  });

  it('should sort articles correctly', () => {
    manager.create('B', '...', 'Dev');
    manager.create('A', '...', 'Dev');
    manager.create('C', '...', 'Dev');

    const result = manager.findByCategory('Dev').sort('asc').execute();

    expect(result.articles.map(a => a.title)).toEqual(['A', 'B', 'C']);
  });

  it('should calculate average rating', () => {
    const a1 = manager.create('A1', '...', 'Dev');
    const a2 = manager.create('A2', '...', 'Dev');
    
    a1.rating = 5;
    a2.rating = 3;

    const result = manager.findByCategory('Dev').execute();

    expect(result.stats.averageRating).toBe(4);
  });
});
