import { describe, it, expect } from 'vitest';
import { filterGlossaryEntries } from '../glossary.js';

describe('filterGlossaryEntries', () => {
  it('should return all entries when query is empty', () => {
    const result = filterGlossaryEntries('');
    expect(result.length).toBeGreaterThan(0);
    expect(result).toHaveLength(8);
  });

  it('should filter entries by term name (case-insensitive)', () => {
    const result = filterGlossaryEntries('api');
    expect(result.length).toBeGreaterThan(0);
    expect(result.some(entry => entry.term === 'API')).toBe(true);
  });

  it('should filter entries by description content (case-insensitive)', () => {
    const result = filterGlossaryEntries('container');
    expect(result.length).toBeGreaterThan(0);
    expect(result.some(entry => 
      entry.description.toLowerCase().includes('container')
    )).toBe(true);
  });

  it('should filter entries by tag (case-insensitive)', () => {
    const result = filterGlossaryEntries('devops');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(entry => 
      entry.tags.some(tag => tag.toLowerCase().includes('devops'))
    )).toBe(true);
  });

  it('should return empty array when no matches found', () => {
    const result = filterGlossaryEntries('nonexistentterm123');
    expect(result).toHaveLength(0);
  });
});
