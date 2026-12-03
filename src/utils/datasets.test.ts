import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();

describe('Stage 2 Datasets Integrity', () => {
  it('validates manifest.json priorities and unique dataset IDs', () => {
    const raw = fs.readFileSync(
      path.join(ROOT, 'datasets/manifest.json'),
      'utf-8'
    );
    const manifest = JSON.parse(raw);

    expect(Array.isArray(manifest.datasets)).toBe(true);
    expect(manifest.datasets.length).toBe(8);

    const ids = manifest.datasets.map((d: { id: string }) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('validates AP multilingual QA dataset has en, te, ur records and required fields', () => {
    const raw = fs.readFileSync(
      path.join(ROOT, 'datasets/qa/ap_agri_qa.json'),
      'utf-8'
    );
    const records = JSON.parse(raw);

    expect(Array.isArray(records)).toBe(true);
    expect(records.length).toBeGreaterThanOrEqual(10);

    const langs = new Set(records.map((r: { language: string }) => r.language));
    expect(langs.has('en')).toBe(true);
    expect(langs.has('te')).toBe(true);
    expect(langs.has('ur')).toBe(true);

    const ids = new Set();
    for (const item of records) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(typeof item.question).toBe('string');
      expect(item.question.length).toBeGreaterThan(5);
      expect(typeof item.answer).toBe('string');
      expect(item.answer.length).toBeGreaterThan(20);
      expect(Array.isArray(item.keywords)).toBe(true);
      expect(item.keywords.length).toBeGreaterThan(0);
      expect(item.verified).toBe(true);
    }
  });

  it('validates disease cards include trilingual symptoms and management', () => {
    const raw = fs.readFileSync(
      path.join(ROOT, 'datasets/disease_cards/ap_disease_cards.json'),
      'utf-8'
    );
    const cards = JSON.parse(raw);

    expect(Array.isArray(cards)).toBe(true);
    expect(cards.length).toBeGreaterThanOrEqual(8);

    const ids = new Set();
    for (const card of cards) {
      expect(ids.has(card.classId)).toBe(false);
      ids.add(card.classId);
      for (const field of [
        'displayNameEn',
        'displayNameTe',
        'displayNameUr',
        'symptomsEn',
        'symptomsTe',
        'symptomsUr',
        'managementEn',
        'managementTe',
        'managementUr',
      ]) {
        expect(typeof card[field]).toBe('string');
        expect(card[field].length).toBeGreaterThan(5);
      }
    }
  });
});
