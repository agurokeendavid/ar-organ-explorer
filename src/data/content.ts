import raw from '../../data/content.json';

export type OrganId =
  | 'heart'
  | 'lungs'
  | 'digestive'
  | 'brain'
  | 'kidneys'
  | 'skeleton'
  | 'muscular'
  | 'reproductive';

export type Organ = {
  id: OrganId;
  name: string;
  system: string;
  model: string;
  /** Attribution the model's licence requires; shown with the model. */
  modelCredit?: string;
  blurb: string;
  lessonTitle: string;
  totalLessons: number;
  stats: { value: string; label: string; source?: string }[];
  /**
   * Where the lesson shows the organ picture, credit and Open 3D viewer: beside every section
   * ('all', the default) or only beside sections with `showModel` ('flagged'), e.g. when the
   * model shows only some of the structures the topic teaches.
   */
  lessonModel?: 'all' | 'flagged';
  parts: OrganPart[];
  /**
   * Models to switch between, for a topic one model can't show (Reproductive: male and female).
   * The first view is the organ's own `model` and `parts`; see getOrganView().
   */
  views?: OrganView[];
};

export type OrganPart = { name: string; description: string; node?: string; source?: string };

/** One model of an organ. Fields left out are the organ's own. */
export type OrganView = {
  id: string;
  /** Button label, e.g. "Female". */
  label: string;
  model?: string;
  modelCredit?: string;
  parts?: OrganPart[];
};

/**
 * `body` paragraphs are separated by a blank line. Within a paragraph, a line starting
 * with "• " is a list item and a paragraph starting with "### " is a sub-heading.
 * Empty `keyword`/`figure` means the section has none.
 */
export type Section = {
  title: string;
  body: string;
  keyword: string;
  definition: string;
  figure: string;
  /** Id of an activity in `content.activities[organId]` shown at the end of the section. */
  activity?: string;
  /**
   * Offer the organ's 3D viewer from this section. Only read for organs with
   * `lessonModel: 'flagged'`; otherwise every section offers it.
   */
  showModel?: boolean;
  /** Which of the organ's `views` the section's picture and viewer button show (default: first). */
  modelView?: string;
  /** Source document › heading / figure, for reviewers. Never rendered. */
  source?: string;
};

export type Question = {
  q: string;
  options: string[];
  answer: number;
  why: string;
  /** Per-option feedback, same order as `options`. */
  feedback?: string[];
  /** Zero-based lesson section the question draws on (for the results note). */
  section?: number;
  source?: string;
};

export type RouteStep = { stop: string; text: string[] };
export type ActivityRoute = { name: string; intro: string; steps: RouteStep[] };

/** Tap-through route activity: the pupil taps each next stop along every route. */
export type RouteActivity = {
  id: string;
  title: string;
  instructions: string;
  tryAgain: string;
  routeDone: string;
  allDone: string;
  /** Shown under the disabled "Next section" button until the activity is done. */
  continueHint: string;
  stops: string[];
  routes: ActivityRoute[];
  source?: string;
};

/** App features a badge can depend on; the badge is shown only once its feature is built. */
export type BadgeFeature = 'ar' | 'videos' | 'tutor' | 'games';

/**
 * One badge as written in content.json. `{topic}` in `name`/`how` is filled per published topic
 * when `perTopic` is set (key becomes `topic_<organId>`).
 */
export type BadgeEntry = {
  key: string;
  name: string;
  how: string;
  /** MaterialIcons name. */
  icon: string;
  tone: 'lessons' | 'model' | 'videos' | 'assess' | 'progress' | 'tutor';
  perTopic?: boolean;
  /** Shown only while this topic is published. */
  topic?: string;
  feature?: BadgeFeature;
  /** Shown only once at least this many topics are published. */
  minTopics?: number;
};

/** A saved tutor question and its answer, shown verbatim. */
export type TutorEntry = {
  q: string;
  a: string;
  /** Topic the answer comes from, when it is taken from a lesson. */
  organId?: OrganId;
  source?: string;
};

export type Content = {
  organs: Organ[];
  sections: Record<string, Section[]>;
  quiz: Record<string, Question[]>;
  tutor: TutorEntry[];
  badges: { list: BadgeEntry[] };
  activities?: Record<string, RouteActivity>;
  /** Organs whose reviewed content is published, keyed by organ id → content version. */
  contentVersion?: Record<string, string>;
  /** Version of a topic's quiz when it changed separately from the lesson. */
  quizVersion?: Record<string, string>;
  /**
   * Organs that are built but hidden from pupils until a teacher approves them, keyed by organ
   * id → the content version they will publish as. Never read for visibility: to publish, move
   * the entry into `contentVersion` (docs/decisions.md).
   */
  pendingApproval?: Record<string, string>;
  demoProgress?: Record<string, number>;
};

export const content = raw as unknown as Content;

export function getOrgan(id: string): Organ | undefined {
  return content.organs.find(organ => organ.id === id);
}

const viewCache = new Map<string, Organ>();

/**
 * The organ with the model, credit and parts of one of its views. Unknown or missing view: the
 * organ itself. The same object is returned every time, so it is safe in hook dependencies.
 */
export function getOrganView(organ: Organ, viewId: string | undefined): Organ {
  const view = organ.views?.find(v => v.id === viewId);
  if (!view) return organ;
  const key = `${organ.id}:${view.id}`;
  let resolved = viewCache.get(key);
  if (!resolved) {
    resolved = {
      ...organ,
      model: view.model ?? organ.model,
      modelCredit: view.modelCredit ?? organ.modelCredit,
      parts: view.parts ?? organ.parts,
    };
    viewCache.set(key, resolved);
  }
  return resolved;
}

export function getSections(organId: string): Section[] {
  return content.sections[organId] ?? [];
}

export function getQuestions(organId: string): Question[] {
  return content.quiz[organId] ?? [];
}

export function getActivityForOrgan(organId: string): RouteActivity | undefined {
  return content.activities?.[organId];
}

export function getActivity(organId: string, activityId: string): RouteActivity | undefined {
  const activity = content.activities?.[organId];
  return activity?.id === activityId ? activity : undefined;
}

/** Question-set version stored with each quiz attempt, so old positional answers stay interpretable. */
export function getQuestionSetVersion(organId: string): string {
  // A topic waiting for approval already has its version, so attempts saved while previewing it
  // keep the same version after it is published.
  const version =
    content.quizVersion?.[organId] ??
    content.contentVersion?.[organId] ?? content.pendingApproval?.[organId] ?? 'legacy';
  return `${organId}:${version}`;
}

/**
 * Saved tutor answers a pupil can see: the general ones and those of published topics. An
 * answer tied to a topic that is still hidden (e.g. waiting for teacher approval) stays out.
 */
export function getTutorEntries(): TutorEntry[] {
  const published = content.contentVersion ?? {};
  return content.tutor.filter(entry => !entry.organId || entry.organId in published);
}

/**
 * Topics shown to pupils: only those with published (reviewed-source) content. A topic in
 * `pendingApproval` (waiting for a teacher) is not shown.
 */
export function getPublishedOrgans(): Organ[] {
  const published = content.contentVersion ?? {};
  return content.organs.filter(organ => organ.id in published);
}

/** Each distinct model credit of the published topics and their views, in catalog order. */
export function getModelCredits(): string[] {
  const credits = getPublishedOrgans().flatMap(organ => [
    organ.modelCredit,
    ...(organ.views ?? []).map(view => view.modelCredit),
  ]);
  return [...new Set(credits.filter((c): c is string => !!c))];
}
