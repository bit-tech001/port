import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACHIEVEMENTS,
  CARD_THEMES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  filterProjects,
  formatIstTime,
  getCardThemeById,
  validateContactForm,
  type ContactFormState,
} from './portfolio';

test('formatIstTime converts UTC timestamp accurately to Asia/Kolkata GMT+5:30', () => {
  // 10:00 UTC == 15:30 IST (GMT+5:30)
  const utcDate = new Date('2026-11-24T10:00:00.000Z');
  assert.equal(formatIstTime(utcDate), '15:30');

  // Day rollover check: 20:00 UTC == 01:30 IST next day
  const lateUtc = new Date('2026-11-24T20:00:00.000Z');
  assert.equal(formatIstTime(lateUtc), '01:30');
});

test('filterProjects returns all projects for All and filters accurately per category', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, PROJECTS.length);

  const aiOnly = filterProjects(PROJECTS, 'AI & SaaS');
  assert.ok(aiOnly.length >= 2);
  assert.ok(aiOnly.every((p) => p.category === 'AI & SaaS'));

  const clientOnly = filterProjects(PROJECTS, 'Client Work');
  assert.equal(clientOnly.length, 2);
  assert.ok(clientOnly.every((p) => p.category === 'Client Work'));
});

test('portfolio data excludes CGPA and client budget/earnings disclosures', () => {
  assert.equal(SKILL_GROUPS.length, 6);
  assert.equal(EXPERIENCES.length, 6);
  assert.equal(ACHIEVEMENTS.length, 3);
  assert.equal(EDUCATION.length, 2);

  const serialized = JSON.stringify({
    PROFILE,
    PROJECTS,
    EXPERIENCES,
    EDUCATION,
    ACHIEVEMENTS,
  });
  assert.equal(/cgpa|8\.60|₹|35,000|55,000|90,000/i.test(serialized), false);
});

test('validateContactForm rejects empty or invalid inputs with explicit field errors', () => {
  const emptyForm: ContactFormState = {
    name: '',
    email: 'not-an-email',
    scope: 'AI & SaaS',
    engagement: '',
    message: 'Too short',
  };

  const result = validateContactForm(emptyForm);
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.engagement);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts complete valid submission', () => {
  const validForm: ContactFormState = {
    name: 'Arjun Sharma',
    email: 'arjun@company.com',
    scope: 'Full-Stack',
    engagement: 'Full-Time / Internship Role',
    message: 'Interested in discussing a Full-Stack Engineer position with our SaaS team.',
  };

  const result = validateContactForm(validForm);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('getCardThemeById resolves known themes and defaults safely to Studio Cream', () => {
  assert.equal(CARD_THEMES.length, 4);
  assert.equal(getCardThemeById('obsidian-noir').isDark, true);
  assert.equal(getCardThemeById('slate-mono').swatchAccent, '#2563EB');
  assert.equal(getCardThemeById('unknown-theme').id, 'studio-cream');
  assert.equal(getCardThemeById(null).id, 'studio-cream');
});
