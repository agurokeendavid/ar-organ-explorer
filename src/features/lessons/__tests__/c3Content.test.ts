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
import { cardImages } from '../../ar/viro/cardImages';
import { getOrganImage } from '../../organs/organImages';
import { parseLessonBody } from '../parseLessonBody';

const MODEL = path.join(__dirname, '../../../../assets/models/digestive-system.glb');

function glbJson(file: string) {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  return JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
}

describe('C3 digestive content', () => {
  const digestive = content.organs.find(o => o.id === 'digestive')!;
  const sections = getSections('digestive');
  const questions = getQuestions('digestive');
  const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)[
    'digestive-system.glb'
  ].nodes;

  it('publishes Digestive after Circulatory and Respiratory, with its own question set', () => {
    expect(getPublishedOrgans().map(o => o.id).slice(0, 3)).toEqual(['heart', 'lungs', 'digestive']);
    expect(getQuestionSetVersion('digestive')).toBe('digestive:q20-2026-12-27');
  });

  it('keeps totalLessons equal to the published section count', () => {
    expect(sections).toHaveLength(4);
    expect(digestive.totalLessons).toBe(sections.length);
    expect(digestive.model).toBe('digestive-system.glb');
  });

  it('has two sourced stats and sourced parts with descriptions', () => {
    expect(digestive.stats).toHaveLength(2);
    digestive.stats.forEach(stat => expect(stat.source).toBeTruthy());
    digestive.parts.forEach(part => {
      expect(part.description.length).toBeGreaterThan(0);
      expect(part.source).toBeTruthy();
    });
  });

  it('labels the five major organs and the three accessory organs', () => {
    expect(digestive.parts.map(p => p.node)).toEqual([
      'mouth',
      'esophagus',
      'stomach',
      'small_intestine',
      'large_intestine',
      'liver',
      'gallbladder',
      'pancreas',
    ]);
  });

  it('every labelled part node exists in the bundled GLB and its model metadata', () => {
    const nodes = (glbJson(MODEL).nodes ?? []).map((n: { name?: string }) => n.name ?? '');
    digestive.parts.forEach(part => {
      expect(nodes).toContain(part.node);
      expect(at[part.node!]).toBeDefined();
    });
  });

  it('stays within the model budget (≤ 40k triangles, ≤ 3 MB)', () => {
    expect(fs.statSync(MODEL).size).toBeLessThanOrEqual(3 * 1024 * 1024);
    const json = glbJson(MODEL);
    let tris = 0;
    for (const mesh of json.meshes) {
      for (const prim of mesh.primitives) tris += json.accessors[prim.indices].count / 3;
    }
    expect(tris).toBeLessThanOrEqual(40000);
  });

  it('keeps anatomical orientation (front view, Y up)', () => {
    // Front view: the body's right (liver, gallbladder, ascending colon label) is on the
    // viewer's left (-X); the stomach is on the body's left.
    expect(at.liver[0]).toBeLessThan(0);
    expect(at.gallbladder[0]).toBeLessThan(0);
    expect(at.large_intestine[0]).toBeLessThan(0);
    expect(at.stomach[0]).toBeGreaterThan(0);
    // Top to bottom along the food route.
    expect(at.mouth[1]).toBeGreaterThan(at.esophagus[1]);
    expect(at.esophagus[1]).toBeGreaterThan(at.stomach[1]);
    expect(at.stomach[1]).toBeGreaterThan(at.small_intestine[1]);
    expect(at.liver[1]).toBeGreaterThan(at.gallbladder[1]);
    // The pancreas lies behind the stomach.
    expect(at.pancreas[2]).toBeLessThan(at.stomach[2]);
  });

  it('carries the BodyParts3D credit, a picture and an AR card', () => {
    expect(digestive.modelCredit).toMatch(/BodyParts3D/);
    expect(getOrganImage('digestive')).toBeDefined();
    const card = AR_CARDS.find(c => c.organId === 'digestive');
    expect(card?.target).toBe('card_digestive');
    expect(cardImages[card!.target]).toBeDefined();
  });

  it('every section body parses into readable blocks and has a source', () => {
    sections.forEach(section => {
      expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
      expect(section.source).toBeTruthy();
    });
  });

  it('section 3 traces the food route in order, step by step', () => {
    const headings = parseLessonBody(sections[2].body)
      .filter(b => b.type === 'heading')
      .map(b => b.text)
      .filter(t => t.startsWith('Step '));
    expect(headings.map(h => h.slice(0, 7))).toEqual([
      'Step 1.',
      'Step 2.',
      'Step 3.',
      'Step 4.',
      'Step 5.',
      'Step 6.',
    ]);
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
    expect(answerOf(1)).toBe('Mouth'); // B
    expect(answerOf(15)).toBe('Mouth → Gullet → Stomach → Small Intestine → Large Intestine'); // A
    expect(answerOf(9)).toBe('Small intestine'); // B
    expect(answerOf(11)).toBe('Large intestine'); // A
    expect(answerOf(18)).toBe(
      'Eating balanced meals, drinking enough water, and exercising regularly.',
    ); // C
  });

  it('shows its tutor answers, and only those of published topics', () => {
    const shown = getTutorEntries();
    expect(shown.filter(e => e.organId === 'digestive')).toHaveLength(6);
    expect(content.tutor.some(e => e.q === 'What happens to food after we eat?' && !e.organId)).toBe(
      false,
    );
    const published = new Set(getPublishedOrgans().map(o => o.id));
    shown.forEach(e => {
      if (e.organId) expect(published.has(e.organId)).toBe(true);
    });
  });
});
