import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { I18N } from '@/data/i18n';
import {
  JOURNEY_MILESTONES,
  PROFILE_IDENTITY,
  PROJECT_QUESTS,
  TECHNICAL_WEIGHT_GROUPS,
} from '@/data/portfolio';
import { withBasePath } from '@/lib/assetPath';

const PHONE_NUMBER_PATTERNS = [
  /\+?55\s*\(?\d{2}\)?\s*9?\d{4}[-.\s]?\d{4}/,
  /\(\d{2}\)\s*9?\d{4}[-.\s]?\d{4}/,
  /\b9\d{4}[-.\s]?\d{4}\b/,
];

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap(collectStrings);
  }
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

describe('Portfolio data integrity', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('prepends NEXT_PUBLIC_BASE_PATH in withBasePath only when configured', () => {
    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '');
    expect(withBasePath('/images/middle-earth-map.svg')).toBe(
      '/images/middle-earth-map.svg',
    );

    vi.stubEnv('NEXT_PUBLIC_BASE_PATH', '/igor-castro-portfolio');
    expect(withBasePath('/images/middle-earth-map.svg')).toBe(
      '/igor-castro-portfolio/images/middle-earth-map.svg',
    );
    expect(withBasePath('audio/shire-ambient.mp3')).toBe(
      '/igor-castro-portfolio/audio/shire-ambient.mp3',
    );
  });

  it('contains zero personal phone numbers across all data and i18n dictionaries', () => {
    const allText = [
      ...collectStrings(PROFILE_IDENTITY),
      ...collectStrings(PROJECT_QUESTS),
      ...collectStrings(JOURNEY_MILESTONES),
      ...collectStrings(TECHNICAL_WEIGHT_GROUPS),
      ...collectStrings(I18N),
    ];

    for (const text of allText) {
      for (const pattern of PHONE_NUMBER_PATTERNS) {
        expect(text).not.toMatch(pattern);
      }
    }
    expect('phone' in PROFILE_IDENTITY).toBe(false);
  });

  it('exposes real GitHub, LinkedIn, email, and existing CV PDF paths', () => {
    expect(PROFILE_IDENTITY.name).toBe('Igor de Castro Abrahão');
    expect(PROFILE_IDENTITY.email).toBe('igordc38@gmail.com');
    expect(PROFILE_IDENTITY.githubUrl).toBe('https://github.com/castrintt');
    expect(PROFILE_IDENTITY.linkedinUrl).toBe(
      'https://www.linkedin.com/in/igor-castro-abr/',
    );
    expect(PROFILE_IDENTITY.cvPaths.pt).toBe(
      '/cv/Igor-de-Castro-Abrahao-Curriculo-PT.pdf',
    );
    expect(PROFILE_IDENTITY.cvPaths.en).toBe(
      '/cv/Igor-de-Castro-Abrahao-Resume-EN.pdf',
    );

    const ptCvFile = resolve(
      process.cwd(),
      'public',
      PROFILE_IDENTITY.cvPaths.pt.replace(/^\//, ''),
    );
    const enCvFile = resolve(
      process.cwd(),
      'public',
      PROFILE_IDENTITY.cvPaths.en.replace(/^\//, ''),
    );
    expect(existsSync(ptCvFile)).toBe(true);
    expect(existsSync(enCvFile)).toBe(true);
  });

  it('provides complete PT and EN localized fields for profile, quests, journey, and technical weight', () => {
    expect(PROFILE_IDENTITY.role.pt.trim().length).toBeGreaterThan(0);
    expect(PROFILE_IDENTITY.role.en.trim().length).toBeGreaterThan(0);
    expect(PROFILE_IDENTITY.location.pt.trim().length).toBeGreaterThan(0);
    expect(PROFILE_IDENTITY.location.en.trim().length).toBeGreaterThan(0);
    expect(PROFILE_IDENTITY.education.pt.trim().length).toBeGreaterThan(0);
    expect(PROFILE_IDENTITY.education.en.trim().length).toBeGreaterThan(0);

    expect(PROJECT_QUESTS.length).toBeGreaterThanOrEqual(6);
    for (const quest of PROJECT_QUESTS) {
      expect(quest.id.trim().length).toBeGreaterThan(0);
      expect(quest.company.trim().length).toBeGreaterThan(0);
      expect(quest.stack.length).toBeGreaterThan(0);
      expect(quest.title.pt.trim().length).toBeGreaterThan(0);
      expect(quest.title.en.trim().length).toBeGreaterThan(0);
      expect(quest.period.pt.trim().length).toBeGreaterThan(0);
      expect(quest.period.en.trim().length).toBeGreaterThan(0);
      expect(quest.summary.pt.trim().length).toBeGreaterThan(0);
      expect(quest.summary.en.trim().length).toBeGreaterThan(0);
      expect(quest.projectOverview.pt.trim().length).toBeGreaterThan(0);
      expect(quest.projectOverview.en.trim().length).toBeGreaterThan(0);
      expect(quest.igorRole.pt.trim().length).toBeGreaterThan(0);
      expect(quest.igorRole.en.trim().length).toBeGreaterThan(0);
      if (quest.externalUrl !== undefined) {
        expect(quest.externalUrl).toMatch(/^https:\/\/.+/);
        expect(new URL(quest.externalUrl).protocol).toBe('https:');
      }
      if (quest.previewImage !== undefined) {
        const previewPaths =
          typeof quest.previewImage === 'string'
            ? [quest.previewImage]
            : [quest.previewImage.pt, quest.previewImage.en];
        for (const previewPath of previewPaths) {
          expect(previewPath.trim().length).toBeGreaterThan(0);
          const previewFile = resolve(
            process.cwd(),
            'public',
            previewPath.replace(/^\//, ''),
          );
          expect(existsSync(previewFile)).toBe(true);
        }
      }
      if (quest.impactMetric) {
        expect(quest.impactMetric.pt.trim().length).toBeGreaterThan(0);
        expect(quest.impactMetric.en.trim().length).toBeGreaterThan(0);
      }
    }

    expect(JOURNEY_MILESTONES).toHaveLength(5);
    const expectedRealms: Record<string, string> = {
      'lowcode-senior': 'gondor',
      'xbits-pleno': 'erebor',
      'skadi-engineer': 'rohan',
      'xbits-junior': 'rivendell',
      'freelance-dev': 'shire',
    };
    for (const milestone of JOURNEY_MILESTONES) {
      expect(milestone.id.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.id).toBe(expectedRealms[milestone.id]);
      expect(milestone.realm.name.pt.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.name.en.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.epithet.pt.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.epithet.en.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.coordinates.trim().length).toBeGreaterThan(0);
      expect(milestone.realm.mapPosition.xPercent).toBeGreaterThan(0);
      expect(milestone.realm.mapPosition.xPercent).toBeLessThan(100);
      expect(milestone.realm.mapPosition.yPercent).toBeGreaterThan(0);
      expect(milestone.realm.mapPosition.yPercent).toBeLessThan(100);
      expect(milestone.company.trim().length).toBeGreaterThan(0);
      expect(milestone.stack.length).toBeGreaterThan(0);
      expect(milestone.role.pt.trim().length).toBeGreaterThan(0);
      expect(milestone.role.en.trim().length).toBeGreaterThan(0);
      expect(milestone.location.pt.trim().length).toBeGreaterThan(0);
      expect(milestone.location.en.trim().length).toBeGreaterThan(0);
      expect(milestone.period.pt.trim().length).toBeGreaterThan(0);
      expect(milestone.period.en.trim().length).toBeGreaterThan(0);
      expect(milestone.highlights.pt.length).toBeGreaterThan(0);
      expect(milestone.highlights.en.length).toBeGreaterThan(0);
    }

    expect(TECHNICAL_WEIGHT_GROUPS).toHaveLength(4);
    for (const group of TECHNICAL_WEIGHT_GROUPS) {
      expect(group.title.pt.trim().length).toBeGreaterThan(0);
      expect(group.title.en.trim().length).toBeGreaterThan(0);
      expect(group.subtitle.pt.trim().length).toBeGreaterThan(0);
      expect(group.subtitle.en.trim().length).toBeGreaterThan(0);
      expect(group.items.length).toBeGreaterThan(0);
      for (const item of group.items) {
        expect(item.name.trim().length).toBeGreaterThan(0);
        expect(item.proof.pt.trim().length).toBeGreaterThan(0);
        expect(item.proof.en.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('keeps PT and EN UI dictionaries in structural parity with non-empty strings', () => {
    const ptKeys = Object.keys(I18N.pt).sort();
    const enKeys = Object.keys(I18N.en).sort();
    expect(ptKeys).toEqual(enKeys);

    for (const value of collectStrings(I18N.pt)) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
    for (const value of collectStrings(I18N.en)) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });
});
