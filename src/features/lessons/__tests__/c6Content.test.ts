/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import {
  content,
  getOrgan,
  getOrganView,
  getPublishedOrgans,
  getQuestions,
  getQuestionSetVersion,
  getSections,
  getTutorEntries,
} from '../../../data/content';
import modelMeta from '../../ar/modelMeta.json';
import { AR_CARDS, cardForTarget } from '../../ar/arCards';
import { getModelSource } from '../../ar/modelAssets';
import { cardImages } from '../../ar/viro/cardImages';
import { getAppBadges } from '../../achievements/appBadges';
import { createTutorClient } from '../../tutor/client';
import { getOrganImage, getOrganImageLabel } from '../../organs/organImages';
import { getOrganProgressList, pickContinueOrgan } from '../organProgress';
import { parseLessonBody } from '../parseLessonBody';
import { sectionShowsModel } from '../lessonModel';

jest.mock('../../../data/repositories/lessonProgress', () => ({
  getAllProgress: () => [{ organ_id: 'reproductive', section_index: 0, completed_at: 1 }],
}));

const ROOT = path.join(__dirname, '../../../..');
const MODEL = path.join(ROOT, 'assets/models/reproductive-system.glb');
const FEMALE_MODEL = path.join(ROOT, 'assets/models/reproductive-system-female.glb');
const VISIBLE = ['heart', 'lungs', 'digestive', 'skeleton', 'muscular', 'reproductive'];

function glbJson(file: string) {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  return JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
}

describe('C6 reproductive content (published 2026-12-21, male and female)', () => {
  const organ = content.organs.find(o => o.id === 'reproductive')!;
  const sections = getSections('reproductive');
  const questions = getQuestions('reproductive');
  const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)[
    'reproductive-system.glb'
  ].nodes;

  describe('published to pupils', () => {
    it('has a content version and is no longer pending', () => {
      expect(content.contentVersion?.reproductive).toBe('c6');
      expect(content.pendingApproval?.reproductive).toBeUndefined();
      expect(getPublishedOrgans().map(o => o.id)).toEqual(VISIBLE);
    });

    it('is in Lessons and Progress, and Home can continue it', () => {
      const list = getOrganProgressList();
      expect(list.map(e => e.organ.id)).toEqual(VISIBLE);
      expect(pickContinueOrgan(list, 'reproductive')?.organ.id).toBe('reproductive');
    });

    it('has a male and a female AR card, each with its own picture', () => {
      const cards = AR_CARDS.filter(c => c.organId === 'reproductive');
      expect(cards.map(c => c.view)).toEqual(['male', 'female']);
      const published = new Set(getPublishedOrgans().map(o => o.id));
      cards.forEach(card => {
        expect(cardForTarget(card.target, published)).toEqual({ kind: 'organ', ...card });
        expect(cardImages[card.target]).toBeDefined();
        expect(fs.existsSync(path.join(ROOT, `assets/ar-cards/${card.target}.png`))).toBe(true);
        expect(organ.views!.some(v => v.id === card.view)).toBe(true);
      });
      expect(AR_CARDS.map(c => c.organId).filter((id, i, all) => all.indexOf(id) === i)).toEqual(VISIBLE);
    });

    it('adds its topic badge, and Full Explorer now that six topics are published', () => {
      const keys = getAppBadges().map(b => b.key);
      expect(keys).toContain('topic_reproductive');
      expect(keys.filter(k => k.startsWith('topic_'))).toHaveLength(6);
      expect(keys).toContain('full_explorer');
    });

    it('answers its saved tutor questions offline', async () => {
      const own = getTutorEntries().filter(e => e.organId === 'reproductive');
      expect(own.length).toBeGreaterThanOrEqual(6);
      for (const entry of own) {
        expect((await createTutorClient().ask(entry.q, {})).text).toBe(entry.a);
      }
    });
  });

  describe('catalog slot (Kidneys) and saved records', () => {
    it('is listed after Muscular, and keeps Brain and Kidneys with their ids', () => {
      const ids = content.organs.map(o => o.id);
      expect(ids.indexOf('reproductive')).toBe(ids.indexOf('muscular') + 1);
      ['brain', 'kidneys'].forEach(id => {
        expect(getOrgan(id)).toBeDefined();
        expect(content.contentVersion?.[id]).toBeUndefined();
        expect(content.pendingApproval?.[id]).toBeUndefined();
        expect(content.demoProgress?.[id]).toBeDefined();
      });
      expect(getModelSource('kidneys.glb')).toBeDefined();
    });

    it('versions quiz attempts as c6', () => {
      expect(getQuestionSetVersion('reproductive')).toBe('reproductive:c6');
    });
  });

  describe('content', () => {
    it('keeps totalLessons equal to the section count and bundles the model', () => {
      expect(sections).toHaveLength(4);
      expect(organ.totalLessons).toBe(sections.length);
      expect(organ.model).toBe('reproductive-system.glb');
      expect(getModelSource(organ.model)).toBeDefined();
    });

    it('has two sourced stats and sourced parts with descriptions', () => {
      expect(organ.stats.map(s => s.value)).toEqual(['5', '≈9']);
      organ.stats.forEach(stat => expect(stat.source).toBeTruthy());
      organ.parts.forEach(part => {
        expect(part.description.length).toBeGreaterThan(0);
        expect(part.source).toBeTruthy();
      });
    });

    it('follows the brief: overview and male parts, female parts, fertilization, puberty', () => {
      expect(sections.map(s => s.title)).toEqual([
        'Introduction',
        'Major Parts of the Female Reproductive System',
        'How the Male and Female Reproductive Systems Work Together?',
        'Changes in the Reproductive System During Puberty',
      ]);
      const headings = (i: number) =>
        parseLessonBody(sections[i].body)
          .filter(b => b.type === 'heading')
          .map(b => b.text);
      expect(headings(0)).toEqual(
        expect.arrayContaining([
          'Functions of the Reproductive System',
          'Major Parts of the Male Reproductive System',
          'A. Testes (Testicles)',
          '2. Scrotum', // typed as "2." in the source (suspected error, kept verbatim)
          'C. Sperm Duct (Vas Deferens)',
          'D. Urethra',
          'E. Penis',
          'Other Important Male Reproductive Glands',
        ]),
      );
      expect(headings(1)).toEqual([
        'A. Ovaries',
        'B. Fallopian Tubes (Oviducts)',
        'C. Uterus',
        'D. Cervix',
        'E. Vagina',
      ]);
      expect(headings(2)).toEqual(
        expect.arrayContaining([
          'A. Sperm Cell and Egg Cell',
          'B. Fertilization',
          'C. Development of a Baby',
          'Flow of Human Reproduction',
        ]),
      );
      expect(headings(3)).toEqual(
        expect.arrayContaining([
          'A. Changes in Boys',
          'B. Changes in Girls',
          'C. Menstruation',
          'How to Keep the Reproductive System Healthy?',
          'Summary of the Lesson',
        ]),
      );
    });

    it('shows the Word table and the flow picture as lists', () => {
      const bullets = parseLessonBody(sections[2].body)
        .filter(b => b.type === 'bullet')
        .map(b => b.text);
      expect(bullets).toContain(
        'Sperm Cell – The male reproductive cell produced in the testes. It has a tail that helps it move.',
      );
      expect(bullets.filter(b => /^Egg Cell \(Ovum\) – /.test(b))).toHaveLength(1);
      const flow = [
        'Sperm Production.',
        'Egg Release.',
        'Fertilization.',
        'Cell Division.',
        'Implantation.',
        'Baby Development.',
      ];
      const starts = bullets.map(b => flow.find(f => b.startsWith(f))).filter(Boolean);
      expect(starts.slice(-6)).toEqual(flow);
    });

    it('every section body parses into readable blocks and has a source', () => {
      sections.forEach(section => {
        expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
        expect(section.source).toBeTruthy();
        expect(!!section.keyword).toBe(!!section.definition);
      });
    });

    it('shows the male model beside section 1 and the female model beside section 2', () => {
      expect(organ.lessonModel).toBe('flagged');
      expect(sections.map(s => sectionShowsModel(organ, s))).toEqual([true, true, false, false]);
      expect(getOrganView(organ, sections[0].modelView).model).toBe('reproductive-system.glb');
      expect(getOrganView(organ, sections[1].modelView).model).toBe('reproductive-system-female.glb');
      expect(getOrganImage('reproductive', 'female')).toBeDefined();
      expect(getOrganImageLabel(organ, 'female')).toBe('3D model of the female reproductive system');
      expect(getOrganImageLabel(organ)).toBe('3D model of the male reproductive system');
    });

    it('leaves every other topic showing the model beside every section', () => {
      content.organs
        .filter(o => o.id !== 'reproductive')
        .forEach(o => {
          expect(o.lessonModel).toBeUndefined();
          getSections(o.id).forEach(s => expect(sectionShowsModel(o, s)).toBe(true));
        });
    });
  });

  describe('model', () => {
    it('labels the male structures the lesson names, on isolated organs', () => {
      expect(organ.parts.map(p => p.node)).toEqual([
        'testes',
        'epididymis',
        'urethra',
        'penis',
        'seminal_vesicles',
        'prostate_gland',
      ]);
      const nodes = (glbJson(MODEL).nodes ?? []).map((n: { name?: string }) => n.name ?? '');
      organ.parts.forEach(part => {
        expect(nodes).toContain(part.node);
        expect(at[part.node!]).toBeDefined();
      });
      // The pale bladder shows where the urethra starts; it is not a labelled part.
      expect(nodes).toContain('urinary_bladder');
      expect(organ.parts.some(p => p.node === 'urinary_bladder')).toBe(false);
      // Nothing beyond the listed organs (no body, skin, bones, vessels or hair).
      expect(nodes.filter((n: string) => n !== 'reproductive').sort()).toEqual(
        [...organ.parts.map(p => p.node!), 'urinary_bladder'].sort(),
      );
    });

    it('stays within the model budget (≤ 40k triangles, ≤ 3 MB)', () => {
      expect(fs.statSync(MODEL).size).toBeLessThanOrEqual(3 * 1024 * 1024);
      const json = glbJson(MODEL);
      let tris = 0;
      for (const mesh of json.meshes) {
        for (const prim of mesh.primitives) tris += json.accessors[prim.indices].count / 3;
      }
      expect(tris).toBeLessThanOrEqual(40000);
      // BodyParts3D's source meshes for these organs total about 5.8k triangles (kept in full).
      expect(tris).toBeGreaterThan(5000);
    });

    it('keeps anatomical orientation (front view, Y up)', () => {
      // Top to bottom: bladder, prostate, testes.
      expect(at.urinary_bladder[1]).toBeGreaterThan(at.prostate_gland[1]);
      expect(at.prostate_gland[1]).toBeGreaterThan(at.testes[1]);
      // The seminal vesicles lie behind the bladder; the penis is in front.
      expect(at.seminal_vesicles[2]).toBeLessThan(at.urinary_bladder[2]);
      expect(at.penis[2]).toBeGreaterThan(at.prostate_gland[2]);
      // Paired labels: testes and seminal vesicles on the body's right (−X), epididymis on the left.
      expect(at.testes[0]).toBeLessThan(0);
      expect(at.seminal_vesicles[0]).toBeLessThan(0);
      expect(at.epididymis[0]).toBeGreaterThan(0);
    });

    it('carries the BodyParts3D credit and a picture', () => {
      expect(organ.modelCredit).toMatch(/BodyParts3D/);
      expect(getOrganImage('reproductive')).toBeDefined();
      expect(fs.existsSync(path.join(ROOT, 'assets/ar-cards/renders/reproductive-male.png'))).toBe(true);
    });
  });

  describe('female model', () => {
    const female = getOrganView(organ, 'female');
    const meta = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)[female.model].nodes;

    it('covers the five female parts the lesson names, in its words', () => {
      expect(female.parts.map(p => p.name)).toEqual(['Ovaries', 'Fallopian tubes', 'Uterus', 'Cervix', 'Vagina']);
      female.parts.forEach(p => expect(sections[1].body).toContain(`Remember: ${p.description}`));
      expect(female).toBe(getOrganView(organ, 'female')); // stable identity for hooks
      expect(getOrganView(organ, 'male').parts).toBe(organ.parts);
      expect(getOrganView(organ, undefined)).toBe(organ);
    });

    it('labels only what the source model has: no label for the vagina', () => {
      const labelled = female.parts.filter(p => p.node);
      expect(labelled.map(p => p.name)).toEqual(['Ovaries', 'Fallopian tubes', 'Uterus', 'Cervix']);
      const nodes = glbJson(FEMALE_MODEL).nodes.map((n: { name?: string }) => n.name);
      labelled.forEach(p => {
        expect(nodes).toContain(p.node);
        expect(meta[p.node!]).toBeDefined();
      });
    });

    it('keeps its budget, orientation and credit', () => {
      const json = glbJson(FEMALE_MODEL);
      let tris = 0;
      for (const mesh of json.meshes) {
        for (const prim of mesh.primitives) tris += json.accessors[prim.indices].count / 3;
      }
      expect(tris).toBeLessThanOrEqual(40000);
      expect(fs.statSync(FEMALE_MODEL).size).toBeLessThanOrEqual(3 * 1024 * 1024);
      // Uterus above the cervix and tilted forward; tube label on the body's left, ovary on the right.
      expect(meta.uterus[1]).toBeGreaterThan(meta.cervix[1]);
      expect(meta.uterus[2]).toBeGreaterThan(meta.cervix[2]);
      expect(meta.ovaries[0]).toBeLessThan(0);
      expect(meta.fallopian_tubes[0]).toBeGreaterThan(0);
      expect(getModelSource(female.model)).toBeDefined();
      expect(female.modelCredit).toMatch(/Human Reference Atlas.*CC BY 4\.0/);
      expect(json.asset.copyright).toMatch(/CC BY 4\.0/);
    });
  });

  describe('quiz', () => {
    it('has five items with in-range answers, per-option feedback and sections', () => {
      expect(questions).toHaveLength(5);
      questions.forEach(q => {
        expect(q.options).toHaveLength(4);
        expect(q.options[q.answer]).toBeDefined();
        expect(q.feedback).toHaveLength(q.options.length);
        expect(q.why).toBe(q.feedback![q.answer]);
        q.feedback!.forEach(f => expect(f).not.toMatch(/^(Correct|Incorrect)\./));
        expect(q.section).toBeGreaterThanOrEqual(0);
        expect(q.section).toBeLessThan(sections.length);
        expect(q.source).toMatch(/Assessment item \d+$/);
      });
      // Male, female, fertilization, development, hygiene.
      expect(questions.map(q => q.section)).toEqual([0, 1, 2, 2, 3]);
    });

    it('maps the source answer letters to the right options', () => {
      const answerOf = (item: number) => {
        const q = questions.find(x => x.source?.endsWith(`item ${item}`))!;
        return q.options[q.answer];
      };
      expect(answerOf(6)).toBe('They produce sperm cells and testosterone.'); // A
      expect(answerOf(10)).toBe('Uterus'); // C (one line, tab-separated)
      expect(answerOf(14)).toBe('Fertilization'); // C (one line)
      expect(answerOf(15)).toBe('Toward the uterus'); // A (two columns: A | C, B | D)
      expect(answerOf(18)).toBe('Practicing proper hygiene and wearing clean underwear.'); // C
      const item15 = questions.find(x => x.source?.endsWith('item 15'))!;
      expect(item15.options).toEqual([
        'Toward the uterus',
        'Toward the ovaries',
        'Toward the urinary bladder',
        'Toward the testes',
      ]);
    });

    it('every correct answer is taught in the lesson', () => {
      const lesson = sections.map(s => `${s.body} ${s.definition}`).join(' ');
      expect(lesson).toMatch(/testes produce sperm cells and the hormone testosterone/);
      expect(lesson).toMatch(/The uterus is where a baby develops during pregnancy/);
      expect(lesson).toMatch(/process in which a sperm cell joins with an egg cell/);
      expect(lesson).toMatch(/travels toward the uterus/);
      expect(lesson).toMatch(/Wear Clean Underwear/);
    });
  });
});
