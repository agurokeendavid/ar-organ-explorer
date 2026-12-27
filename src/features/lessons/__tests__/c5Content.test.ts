/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import {
  content,
  getOrgan,
  getPublishedOrgans,
  getQuestions,
  getQuestionSetVersion,
  getSections,
  getTutorEntries,
} from '../../../data/content';
import modelMeta from '../../ar/modelMeta.json';
import { AR_CARDS } from '../../ar/arCards';
import { getModelSource } from '../../ar/modelAssets';
import { cardImages } from '../../ar/viro/cardImages';
import { getOrganImage } from '../../organs/organImages';
import { parseLessonBody } from '../parseLessonBody';

const MODEL = path.join(__dirname, '../../../../assets/models/muscular-system.glb');

function glbJson(file: string) {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  return JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
}

describe('C5 muscular content', () => {
  const muscular = content.organs.find(o => o.id === 'muscular')!;
  const sections = getSections('muscular');
  const questions = getQuestions('muscular');
  const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)[
    'muscular-system.glb'
  ].nodes;

  it('takes the visible catalog slot Brain held, listed after Skeletal in module order', () => {
    expect(getPublishedOrgans().map(o => o.id)).toEqual([
      'heart',
      'lungs',
      'digestive',
      'skeleton',
      'muscular',
      'reproductive',
    ]);
    expect(getQuestionSetVersion('muscular')).toBe('muscular:q20-2026-12-27');
  });

  it('keeps the hidden Brain and Kidneys entries and ids for their saved records', () => {
    ['brain', 'kidneys'].forEach(id => {
      expect(getOrgan(id)).toBeDefined();
      expect(content.contentVersion?.[id]).toBeUndefined();
      expect(content.demoProgress?.[id]).toBeDefined();
    });
    expect(content.demoProgress?.muscular).toBe(0);
  });

  it('keeps totalLessons equal to the published section count and bundles the model', () => {
    expect(sections).toHaveLength(4);
    expect(muscular.totalLessons).toBe(sections.length);
    expect(muscular.model).toBe('muscular-system.glb');
    expect(getModelSource(muscular.model)).toBeDefined();
  });

  it('has two sourced stats and sourced parts with descriptions', () => {
    expect(muscular.stats.map(s => s.value)).toEqual(['600+', '3']);
    muscular.stats.forEach(stat => expect(stat.source).toBeTruthy());
    muscular.parts.forEach(part => {
      expect(part.description.length).toBeGreaterThan(0);
      expect(part.source).toBeTruthy();
    });
  });

  it('labels the muscles the lesson names', () => {
    expect(muscular.parts.map(p => p.node)).toEqual([
      'biceps',
      'triceps',
      'diaphragm',
      'intercostal_muscles',
      'abdominal_muscles',
    ]);
  });

  it('every labelled part node exists in the bundled GLB and its model metadata', () => {
    const nodes = (glbJson(MODEL).nodes ?? []).map((n: { name?: string }) => n.name ?? '');
    muscular.parts.forEach(part => {
      expect(nodes).toContain(part.node);
      expect(at[part.node!]).toBeDefined();
    });
    // The pale skeleton base is in the model but is not a labelled part.
    expect(nodes).toContain('bones');
    expect(muscular.parts.some(p => p.node === 'bones')).toBe(false);
  });

  it('stays within the model budget (≤ 40k triangles, ≤ 3 MB)', () => {
    expect(fs.statSync(MODEL).size).toBeLessThanOrEqual(3 * 1024 * 1024);
    const json = glbJson(MODEL);
    let tris = 0;
    for (const mesh of json.meshes) {
      for (const prim of mesh.primitives) tris += json.accessors[prim.indices].count / 3;
    }
    expect(tris).toBeLessThanOrEqual(40000);
    expect(tris).toBeGreaterThan(20000); // a real model, not a placeholder
  });

  it('keeps anatomical orientation (front view, Y up)', () => {
    // Top to bottom: intercostals and biceps (chest and upper arm), diaphragm, abdominal muscles.
    expect(at.intercostal_muscles[1]).toBeGreaterThan(at.diaphragm[1]);
    expect(at.biceps[1]).toBeGreaterThan(at.diaphragm[1]);
    expect(at.diaphragm[1]).toBeGreaterThan(at.abdominal_muscles[1]);
    // The biceps is on the front of the arm, the triceps on the back.
    expect(at.biceps[2]).toBeGreaterThan(at.triceps[2]);
    // Arm labels sit outside the trunk; the intercostals are on the body's left (+X).
    expect(Math.abs(at.biceps[0])).toBeGreaterThan(Math.abs(at.diaphragm[0]));
    expect(Math.abs(at.triceps[0])).toBeGreaterThan(Math.abs(at.abdominal_muscles[0]));
    expect(at.intercostal_muscles[0]).toBeGreaterThan(0);
    // The abdominal muscles are in front of the diaphragm.
    expect(at.abdominal_muscles[2]).toBeGreaterThan(at.diaphragm[2]);
  });

  it('carries the BodyParts3D credit, a picture and an AR card', () => {
    expect(muscular.modelCredit).toMatch(/BodyParts3D/);
    expect(getOrganImage('muscular')).toBeDefined();
    const card = AR_CARDS.find(c => c.organId === 'muscular');
    expect(card?.target).toBe('card_muscular');
    expect(cardImages[card!.target]).toBeDefined();
  });

  it('every section body parses into readable blocks and has a source', () => {
    sections.forEach(section => {
      expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
      expect(section.source).toBeTruthy();
      // A keyword card needs both parts, or neither.
      expect(!!section.keyword).toBe(!!section.definition);
    });
  });

  it('section 2 compares the three muscle types in the reader', () => {
    const blocks = parseLessonBody(sections[1].body);
    expect(blocks).toContainEqual({
      type: 'heading',
      text: 'Comparison of the Three Types of Muscles',
    });
    const bullets = blocks.filter(b => b.type === 'bullet').map(b => b.text);
    expect(bullets).toHaveLength(3);
    expect(bullets[0]).toMatch(/^Skeletal Muscle – Attached to bones – .* – Voluntary$/);
    expect(bullets[1]).toMatch(/^Smooth Muscle – .* – Involuntary$/);
    expect(bullets[2]).toMatch(/^Cardiac Muscle – Heart – .* – Involuntary$/);
  });

  it('section 3 gives the bending and straightening steps', () => {
    const headings = parseLessonBody(sections[2].body)
      .filter(b => b.type === 'heading')
      .map(b => b.text);
    expect(headings).toEqual(
      expect.arrayContaining([
        'Example: How the Biceps and Triceps Work',
        'A. Bending the Arm (Flexion)',
        'B. Straightening the Arm (Extension)',
      ]),
    );
    expect(sections[2].showModel).toBe(true);
  });

  it('has 20 quiz items with in-range answers, per-option feedback and sections', () => {
    expect(questions).toHaveLength(20);
    questions.forEach(q => {
      expect(q.options).toHaveLength(4);
      expect(q.options[q.answer]).toBeDefined();
      expect(q.feedback).toHaveLength(q.options.length);
      expect(q.why).toBe(q.feedback![q.answer]);
      q.feedback!.forEach(f => expect(f).not.toMatch(/^(Correct|Incorrect)\.|–/));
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
    expect(answerOf(2)).toBe('Maintaining body posture'); // C (two-column layout: A | C, B | D)
    expect(answerOf(20)).toBe(
      'Skeletal muscles are voluntary, while smooth and cardiac muscles work involuntarily.',
    ); // B (upper-letter Word list)
    expect(answerOf(9)).toBe('Contraction'); // A (two-column layout)
    expect(answerOf(7)).toBe('The biceps contracts while the triceps relaxes.'); // B
    expect(answerOf(17)).toBe('Walking, swimming, and playing sports regularly'); // C
  });

  it('shows its tutor answers, and only those of published topics', () => {
    const shown = getTutorEntries();
    expect(shown.filter(e => e.organId === 'muscular')).toHaveLength(6);
    // No unsourced general answer is about muscles.
    content.tutor
      .filter(e => !e.organId)
      .forEach(e => expect(`${e.q} ${e.a}`).not.toMatch(/muscle|biceps|triceps|tendon/i));
    const published = new Set(getPublishedOrgans().map(o => o.id));
    shown.forEach(e => {
      if (e.organId) expect(published.has(e.organId)).toBe(true);
    });
  });
});
