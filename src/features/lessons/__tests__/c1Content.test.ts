/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import {
  content,
  getActivity,
  getPublishedOrgans,
  getQuestions,
  getQuestionSetVersion,
  getSections,
} from '../../../data/content';
import { parseLessonBody } from '../parseLessonBody';

function glbNodeNames(file: string): string[] {
  const buf = fs.readFileSync(file);
  // GLB: 12-byte header, then chunk 0 = JSON (length, type, data).
  const jsonLength = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLength).toString('utf8'));
  return (json.nodes ?? []).map((n: { name?: string }) => n.name ?? '');
}

describe('C1 circulatory content', () => {
  const heart = content.organs.find(o => o.id === 'heart')!;
  const sections = getSections('heart');
  const questions = getQuestions('heart');

  it('publishes the circulatory pilot topic', () => {
    expect(getPublishedOrgans().map(o => o.id)).toContain('heart');
    expect(getQuestionSetVersion('heart')).toBe('heart:q20-2026-12-27');
  });

  it('keeps totalLessons equal to the published section count', () => {
    expect(sections).toHaveLength(4);
    expect(heart.totalLessons).toBe(sections.length);
  });

  it('has exactly two stats and parts with descriptions', () => {
    expect(heart.stats).toHaveLength(2);
    expect(heart.parts.length).toBeGreaterThanOrEqual(4);
    heart.parts.forEach(part => expect(part.description.length).toBeGreaterThan(0));
  });

  it('every labelled part node exists in the bundled heart.glb', () => {
    const nodes = glbNodeNames(path.join(__dirname, '../../../../assets/models/heart.glb'));
    heart.parts.forEach(part => expect(nodes).toContain(part.node));
  });

  it('every section body parses into readable blocks and has a source', () => {
    sections.forEach(section => {
      expect(parseLessonBody(section.body).length).toBeGreaterThan(0);
      expect(section.source).toBeTruthy();
    });
  });

  it('links the route activity from the "follow the blood" section', () => {
    const withActivity = sections.filter(s => s.activity);
    expect(withActivity).toHaveLength(1);
    const activity = getActivity('heart', withActivity[0].activity!);
    expect(activity).toBeDefined();
    activity!.routes.forEach(route =>
      route.steps.forEach(step => expect(activity!.stops).toContain(step.stop)),
    );
  });

  it('has 20 quiz items with in-range answers, per-option feedback and sections', () => {
    expect(questions).toHaveLength(20);
    questions.forEach(q => {
      expect(q.options).toHaveLength(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(q.feedback).toHaveLength(q.options.length);
      expect(q.why).toBe(q.feedback![q.answer]);
      expect(q.section).toBeGreaterThanOrEqual(0);
      expect(q.section).toBeLessThan(sections.length);
      expect(q.source).toMatch(/Assessment item \d+$/);
    });
  });

  it('maps item 4 (two-column options) to Platelets', () => {
    const item4 = questions.find(q => q.source?.endsWith(' item 4'))!;
    expect(item4.options).toEqual(['Red blood cells', 'White blood cells', 'Plasma', 'Platelets']);
    expect(item4.options[item4.answer]).toBe('Platelets');
  });
});
