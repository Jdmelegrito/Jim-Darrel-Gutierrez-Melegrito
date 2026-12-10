import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterTimelineByTrack,
  filterProjects,
  getOrderedSkillCategories,
  filterCertificationsByTrack,
  validateInquiryForm,
  getRoleTrackById,
} from './portfolioLogic';

test('getRoleTrackById returns exact track metadata for all 6 tracks', () => {
  const seTrack = getRoleTrackById('sales-engineer');
  assert.equal(
    seTrack.label,
    'Sales Engineer (Industrial Instrumentation & Construction Steel)'
  );
  const kennelTrack = getRoleTrackById('dog-breeder');
  assert.equal(kennelTrack.label, 'Dog Breeder & Kennel Operator');
});

test('filterTimelineByTrack returns all 5 career entries for "all" and targeted entries for specific tracks', () => {
  const allEntries = filterTimelineByTrack('all');
  assert.equal(allEntries.length, 5);

  const dogBreederEntries = filterTimelineByTrack('dog-breeder');
  assert.equal(dogBreederEntries.length, 1);
  assert.equal(dogBreederEntries[0].id, 'independent-specialist');

  const salesEngineerEntries = filterTimelineByTrack('sales-engineer');
  assert.equal(salesEngineerEntries.length, 5);
});

test('filterProjects filters across role tracks and categories accurately', () => {
  const allProjects = filterProjects('all', 'All');
  assert.equal(allProjects.length, 7);

  const salesEngineerProjects = filterProjects('sales-engineer', 'All');
  assert.equal(salesEngineerProjects.length, 2);
  assert.deepEqual(
    salesEngineerProjects.map((p) => p.id),
    ['solarpower-solutions', 'b2b-automation-visual-suites']
  );

  const hospitalityProjects = filterProjects('all', 'Hospitality Web Apps');
  assert.equal(hospitalityProjects.length, 1);
  assert.equal(hospitalityProjects[0].id, 'private-resort-systems');
});

test('getOrderedSkillCategories prioritizes matching track categories', () => {
  const kennelOnly = getOrderedSkillCategories('dog-breeder', true);
  assert.equal(kennelOnly.length, 1);
  assert.equal(kennelOnly[0].id, 'kennel-operations');

  const kennelPrioritized = getOrderedSkillCategories('dog-breeder', false);
  assert.equal(kennelPrioritized.length, 5);
  assert.equal(kennelPrioritized[0].id, 'kennel-operations');
});

test('filterCertificationsByTrack returns relevant certifications per role track', () => {
  const allCerts = filterCertificationsByTrack('all');
  assert.equal(allCerts.length, 6);

  const vaCerts = filterCertificationsByTrack('non-voice-va');
  assert.equal(vaCerts.length, 2);
});

test('validateInquiryForm enforces required fields and valid email format', () => {
  const emptyResult = validateInquiryForm({
    senderName: '',
    senderEmail: '',
    companyOrLocation: '',
    selectedRoleTrack: 'sales-engineer',
    engagementType: 'Full-Time Role',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.senderName);
  assert.ok(emptyResult.errors.senderEmail);
  assert.ok(emptyResult.errors.message);

  const invalidEmailResult = validateInquiryForm({
    senderName: 'Engr. Marco Reyes',
    senderEmail: 'not-an-email',
    companyOrLocation: 'Makati City',
    selectedRoleTrack: 'sales-engineer',
    engagementType: 'Technical Quotation / B2B Supply',
    message: 'Looking for calibration instruments quotation.',
  });
  assert.equal(invalidEmailResult.valid, false);
  assert.ok(invalidEmailResult.errors.senderEmail);

  const validResult = validateInquiryForm({
    senderName: 'Engr. Marco Reyes',
    senderEmail: 'marco.reyes@industrialcorp.ph',
    companyOrLocation: 'Makati City',
    selectedRoleTrack: 'sales-engineer',
    engagementType: 'Technical Quotation / B2B Supply',
    message: 'Looking for temperature and pressure calibration instruments quotation.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});
