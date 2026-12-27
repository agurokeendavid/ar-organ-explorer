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

const MODEL = path.join(__dirname, '../../../../assets/models/skeleton.glb');

function glbJson(file: string) {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  return JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
}

describe('C4 skeletal content', () => {
  const skeleton = content.organs.find(o => o.id === 'skeleton')!;
  const sections = getSections('skeleton');
  const questions = getQuestions('skeleton');
  const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)['skeleton.glb']
    .nodes;

  it('publishes Skeletal after Circulatory, Respiratory and Digestive, with its own question set', () => {
    expect(getPublishedOrgans().map(o => o.id).slice(0, 4)).toEqual([
      'heart',
      'lungs',
      'digestive',
      'skeleton',
    ]);
    expect(getQuestionSetVersion('skeleton')).toBe('skeleton:q20-2026-12-27');
  });

  it('keeps totalLessons equal to the published section count', () => {
    expect(sections).toHaveLength(4);
    expect(skeleton.totalLessons).toBe(sections.length);
    expect(skeleton.model).toBe('skeleton.glb');
  });

  it('has two sourced stats and sourced parts with descriptions', () => {
    expect(skeleton.stats).toHaveLength(2);
    expect(skeleton.stats[0].value).toBe('206');
    skeleton.stats.forEach(stat => expect(stat.source).toBeTruthy());
    skeleton.parts.forEach(part => {
      expect(part.description.length).toBeGreaterThan(0);
      expect(part.source).toBeTruthy();
    });
  });

  it('labels the axial and appendicular parts, replacing the placeholder parts', () => {
    expect(skeleton.parts.map(p => p.node)).toEqual([
      'skull',
      'vertebral_column',
      'rib_cage',
      'sternum',
      'shoulder_girdle',
      'arms_hands',
      'pelvic_girdle',
      'legs_feet',
    ]);
    ['ribs', 'spine', 'pelvis', 'femur'].forEach(old =>
      expect(skeleton.parts.some(p => p.node === old)).toBe(false),
    );
  });

  it('every labelled part node exists in the bundled GLB and its model metadata', () => {
    const nodes = (glbJson(MODEL).nodes ?? []).map((n: { name?: string }) => n.name ?? '');
    skeleton.parts.forEach(part => {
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
    expect(tris).toBeGreaterThan(20000); // a real skeleton, not the placeholder
  });

  it('keeps anatomical orientation (front view, Y up)', () => {
    // Top to bottom: skull, shoulder girdle, sternum, vertebral column label, pelvis, legs.
    expect(at.skull[1]).toBeGreaterThan(at.shoulder_girdle[1]);
    expect(at.shoulder_girdle[1]).toBeGreaterThan(at.sternum[1]);
    expect(at.sternum[1]).toBeGreaterThan(at.vertebral_column[1]);
    expect(at.vertebral_column[1]).toBeGreaterThan(at.pelvic_girdle[1]);
    expect(at.pelvic_girdle[1]).toBeGreaterThan(at.legs_feet[1]);
    // The sternum is in front of the vertebral column, on the midline.
    expect(at.sternum[2]).toBeGreaterThan(at.vertebral_column[2]);
    expect(Math.abs(at.sternum[0])).toBeLessThan(0.02);
    // Labels of paired parts sit on one side: the arm label is outside the rib cage label.
    expect(Math.abs(at.arms_hands[0])).toBeGreaterThan(Math.abs(at.rib_cage[0]));
  });

  it('carries the BodyParts3D credit, a picture and an AR card', () => {
    expect(skeleton.modelCredit).toMatch(/BodyParts3D/);
    expect(getOrganImage('skeleton')).toBeDefined();
    const card = AR_CARDS.find(c => c.organId === 'skeleton');
    expect(card?.target).toBe('card_skeleton');
    expect(cardImages[card!.target]).toBeDefined();
  });

  it('every section body parses into readable blocks and has a source', () => {
    sections.forEach(section => {
      expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
      expect(section.source).toBeTruthy();
    });
  });

  it('section 3 compares the four joint types in the reader', () => {
    const headings = parseLessonBody(sections[2].body)
      .filter(b => b.type === 'heading')
      .map(b => b.text);
    expect(headings).toEqual(
      expect.arrayContaining([
        '1. Hinge Joint',
        '2. Ball-and-Socket Joint',
        '3. Pivot Joint',
        '4. Gliding Joint',
        'Comparison of the Different Types of Joints',
        'Cartilage and Ligaments',
      ]),
    );
    expect(sections[2].body).toContain('• Hinge – Elbow and knee – Bends and straightens');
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
    expect(answerOf(2)).toBe('Skull'); // C (two-column layout: A | C, B | D)
    expect(answerOf(3)).toMatch(/^The axial skeleton includes the central part/); // A
    expect(answerOf(4)).toBe('Hinge joint'); // D (two-column layout)
    expect(answerOf(8)).toBe('Muscles pull on the bones while the knee joints allow them to move.'); // D
    expect(answerOf(18)).toBe(
      'Exercising regularly, eating calcium-rich foods, and getting enough sleep.',
    ); // C
  });

  it('shows its tutor answers, and only those of published topics', () => {
    const shown = getTutorEntries();
    expect(shown.filter(e => e.organId === 'skeleton')).toHaveLength(6);
    expect(content.tutor.some(e => e.q === 'Why do we have bones?' && !e.organId)).toBe(false);
    const published = new Set(getPublishedOrgans().map(o => o.id));
    shown.forEach(e => {
      if (e.organId) expect(published.has(e.organId)).toBe(true);
    });
  });
});
