/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import {
  content,
  getPublishedOrgans,
  getQuestions,
  getQuestionSetVersion,
  getSections,
  getTutorEntries,
} from '../../../data/content';
import modelMeta from '../../ar/modelMeta.json';
import { AR_CARDS } from '../../ar/arCards';
import { parseLessonBody } from '../parseLessonBody';

function glbNodeNames(file: string): string[] {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
  return (json.nodes ?? []).map((n: { name?: string }) => n.name ?? '');
}

describe('C2 respiratory content', () => {
  const lungs = content.organs.find(o => o.id === 'lungs')!;
  const sections = getSections('lungs');
  const questions = getQuestions('lungs');

  it('publishes Respiratory after Circulatory, with its own question set', () => {
    expect(getPublishedOrgans().map(o => o.id).slice(0, 2)).toEqual(['heart', 'lungs']);
    expect(getQuestionSetVersion('lungs')).toBe('lungs:q20-2026-12-27');
  });

  it('keeps totalLessons equal to the published section count', () => {
    expect(sections).toHaveLength(4);
    expect(lungs.totalLessons).toBe(sections.length);
  });

  it('has two sourced stats and sourced parts with descriptions', () => {
    expect(lungs.stats).toHaveLength(2);
    lungs.stats.forEach(stat => expect(stat.source).toBeTruthy());
    lungs.parts.forEach(part => {
      expect(part.description.length).toBeGreaterThan(0);
      expect(part.source).toBeTruthy();
    });
  });

  it('every labelled part node exists in the bundled lungs.glb and its model metadata', () => {
    const nodes = glbNodeNames(path.join(__dirname, '../../../../assets/models/lungs.glb'));
    const meta = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)['lungs.glb'];
    lungs.parts.forEach(part => {
      expect(nodes).toContain(part.node);
      expect(meta.nodes[part.node!]).toBeDefined();
    });
  });

  it('keeps anatomical orientation (front view, Y up)', () => {
    const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)['lungs.glb']
      .nodes;
    // Front view: the body's right lung is on the viewer's left (-X).
    expect(at.right_lung[0]).toBeLessThan(0);
    expect(at.left_lung[0]).toBeGreaterThan(0);
    expect(at.nose[1]).toBeGreaterThan(at.trachea[1]);
    expect(at.trachea[1]).toBeGreaterThan(at.bronchi[1]);
    expect(at.bronchi[1]).toBeGreaterThan(at.diaphragm[1]);
  });

  it('carries the BodyParts3D credit and has an AR card', () => {
    expect(lungs.modelCredit).toMatch(/BodyParts3D/);
    expect(AR_CARDS.map(c => c.organId)).toContain('lungs');
  });

  it('every section body parses into readable blocks and has a source', () => {
    sections.forEach(section => {
      expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
      expect(section.source).toBeTruthy();
    });
  });

  it('has 20 quiz items with in-range answers, per-option feedback and sections', () => {
    expect(questions).toHaveLength(20);
    questions.forEach(q => {
      expect(q.options).toHaveLength(4);
      expect(q.options[q.answer]).toBeDefined();
      expect(q.feedback).toHaveLength(q.options.length);
      expect(q.why).toBe(q.feedback![q.answer]);
      expect(q.section).toBeGreaterThanOrEqual(0);
      expect(q.section).toBeLessThan(sections.length);
      expect(q.source).toMatch(/Assessment item \d+$/);
    });
  });

  it('maps the source answer letters to the right options', () => {
    const answerOf = (item: number) => {
      const q = questions.find(x => x.source?.endsWith(` item ${item}`))!;
      return q.options[q.answer];
    };
    expect(answerOf(1)).toBe('It filters, warms, and moistens the air we breathe.');
    expect(answerOf(15)).toBe('Nose → Windpipe → Bronchi → Bronchioles → Alveoli');
    expect(answerOf(10)).toBe('It becomes larger, allowing the lungs to expand.');
    expect(answerOf(16)).toBe('Moving oxygen into the blood and carbon dioxide out of the blood.');
    expect(answerOf(18)).toBe('Exercising regularly, avoiding smoke, and keeping surroundings clean.');
  });

  it('shows tutor answers only for published topics', () => {
    const shown = getTutorEntries();
    expect(shown.some(e => e.organId === 'lungs')).toBe(true);
    const published = new Set(getPublishedOrgans().map(o => o.id));
    shown.forEach(e => {
      if (e.organId) expect(published.has(e.organId)).toBe(true);
    });
  });
});
