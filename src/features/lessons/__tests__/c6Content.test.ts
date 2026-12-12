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
import { AR_CARDS, cardForOrgan, cardForTarget } from '../../ar/arCards';
import { getModelSource } from '../../ar/modelAssets';
import { cardImages } from '../../ar/viro/cardImages';
import { getAppBadges } from '../../achievements/appBadges';
import { getVisibleBadges } from '../../achievements/badgeCatalog';
import { BUILT_FEATURES } from '../../../app/pilot';
import { createTutorClient } from '../../tutor/client';
import { matchQuestion } from '../../tutor/matcher';
import { getOrganImage } from '../../organs/organImages';
import { getOrganProgressList, pickContinueOrgan } from '../organProgress';
import { parseLessonBody } from '../parseLessonBody';
import { sectionShowsModel } from '../lessonModel';

jest.mock('../../../data/repositories/lessonProgress', () => ({
  getAllProgress: () => [
    // Rows a dev preview could leave behind must not surface the hidden topic.
    { organ_id: 'reproductive', section_index: 0, completed_at: 1 },
  ],
}));

const ROOT = path.join(__dirname, '../../../..');
const MODEL = path.join(ROOT, 'assets/models/reproductive-system.glb');
const VISIBLE = ['heart', 'lungs', 'digestive', 'skeleton', 'muscular'];

function glbJson(file: string) {
  const buf = fs.readFileSync(file);
  const jsonLength = buf.readUInt32LE(12);
  return JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
}

describe('C6 reproductive content (built, hidden until a teacher approves)', () => {
  const organ = content.organs.find(o => o.id === 'reproductive')!;
  const sections = getSections('reproductive');
  const questions = getQuestions('reproductive');
  const at = (modelMeta as Record<string, { nodes: Record<string, number[]> }>)[
    'reproductive-system.glb'
  ].nodes;

  describe('hidden from pupils', () => {
    it('is pending approval, not published', () => {
      expect(content.contentVersion?.reproductive).toBeUndefined();
      expect(content.pendingApproval?.reproductive).toBe('c6');
      expect(getPublishedOrgans().map(o => o.id)).toEqual(VISIBLE);
    });

    it('stays out of Lessons, Home Continue and Progress', () => {
      const list = getOrganProgressList();
      expect(list.map(e => e.organ.id)).toEqual(VISIBLE);
      // Even with a saved row for it and an unknown active id, Continue never picks it.
      expect(pickContinueOrgan(list, 'reproductive')?.organ.id).not.toBe('reproductive');
    });

    it('has no AR card, so the scanner neither shows it nor prints it', () => {
      expect(cardForOrgan('reproductive')).toBeUndefined();
      expect(AR_CARDS.map(c => c.organId)).toEqual(VISIBLE);
      expect(Object.keys(cardImages)).not.toContain('card_reproductive');
      const published = new Set(getPublishedOrgans().map(o => o.id));
      expect(cardForTarget('card_reproductive', published)).toEqual({ kind: 'unknown' });
      expect(fs.existsSync(path.join(ROOT, 'assets/ar-cards/card_reproductive.png'))).toBe(false);
    });

    it('adds no badge: no "Reproductive Expert", and minTopics still counts five topics', () => {
      const keys = getAppBadges().map(b => b.key);
      expect(keys).not.toContain('topic_reproductive');
      expect(getAppBadges().filter(b => b.key.startsWith('topic_'))).toHaveLength(5);
      // AR Adventurer (minTopics 3) is visible with five published topics, and a badge needing
      // six published topics would stay hidden.
      expect(keys).toContain('ar_adventurer');
      const needsSix = [{ ...content.badges.list[0], key: 'six', minTopics: 6 }];
      expect(getVisibleBadges(needsSix, getPublishedOrgans(), BUILT_FEATURES)).toHaveLength(0);
    });

    it('keeps its tutor answers out of the chips and the offline matcher', async () => {
      const shown = getTutorEntries();
      expect(shown.some(e => e.organId === 'reproductive')).toBe(false);
      const own = content.tutor.filter(e => e.organId === 'reproductive');
      expect(own.length).toBeGreaterThanOrEqual(6);
      // Typing an exact saved question finds nothing from the hidden topic.
      for (const entry of own) {
        expect(matchQuestion(entry.q, shown)?.entry.organId).not.toBe('reproductive');
        const reply = await createTutorClient().ask(entry.q, {});
        expect(reply.text).not.toBe(entry.a);
      }
      // No unsourced general answer covers this topic.
      content.tutor
        .filter(e => !e.organId)
        .forEach(e =>
          expect(`${e.q} ${e.a}`).not.toMatch(
            /reproduct|sperm|egg cell|ovar|uter|test[ie]s|puberty|menstru|fertili|penis|vagina/i,
          ),
        );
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

    it('versions quiz attempts as c6 now and after approval', () => {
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
      // Only the male section offers the model (it shows male structures only).
      expect(sections.map(s => !!s.showModel)).toEqual([true, false, false, false]);
    });

    it('shows the (male) model picture and viewer button beside section 1 only', () => {
      expect(organ.lessonModel).toBe('flagged');
      expect(sections.map(s => sectionShowsModel(organ, s))).toEqual([true, false, false, false]);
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
      expect(fs.existsSync(path.join(ROOT, 'assets/ar-cards/renders/reproductive.png'))).toBe(true);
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
