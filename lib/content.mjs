// The shape of the journal: subjects, series and labels from the brand brief.
export const SITE = {
  name: 'The Favour Journal', founder: 'Favour Oshodin',
  tagline: 'Life. Ideas. Experiences. Perspectives.', line: 'Look closer. Live thoughtfully.',
  description: 'A personal publication exploring the many dimensions of life through warm storytelling, thoughtful opinions, meaningful experiences and inspiring perspectives.',
};
export const CATEGORIES = [
  ['life-and-becoming', 'Life & Becoming', 'Identity, womanhood, personal growth, relationships, self-awareness, life transitions and everyday lessons.'],
  ['ideas-and-society', 'Ideas & Society', 'Opinions, culture, education, social expectations, human behaviour, critical thinking and observations.'],
  ['health-and-humanity', 'Health & Humanity', 'Medicine, women’s health, public health, healthcare accessibility and patient-centred care.'],
  ['faith-and-purpose', 'Faith & Purpose', 'Christian living, values, convictions, character, spiritual growth and meaning.'],
  ['work-and-leadership', 'Work & Leadership', 'Entrepreneurship, ambition, leadership, professional growth, discipline and purpose.'],
  ['experiences-and-reflections', 'Experiences & Reflections', 'Personal stories, conversations, encounters, observations and unexpected lessons.'],
].map(([slug, name, about]) => ({ slug, name, about }));
export const SERIES = [
  ['consider-this', 'Consider This', 'Opinions and perspectives on issues worth examining.'],
  ['in-the-margins', 'In the Margins', 'Short reflections, thoughts and observations.'],
  ['unlearning', 'Unlearning', 'Revisiting assumptions and beliefs.'],
  ['notes-from-the-journey', 'Notes from the Journey', 'Personal experiences and lessons.'],
  ['the-human-side', 'The Human Side', 'Stories that explore empathy and human experience.'],
  ['a-question-of-health', 'A Question of Health', 'Medical and health-related educational writing.'],
  ['the-other-perspective', 'The Other Perspective', 'Looking at issues from different angles.'],
].map(([slug, name, about]) => ({ slug, name, about }));
// Every piece says what sort of writing it is, so readers never mistake an opinion for medical information.
export const KINDS = {
  personal: ['Personal experience', ''],
  opinion: ['Opinion', ''],
  educational: ['Educational', 'This piece is for general education. It is not medical advice, and it cannot replace a conversation with a health professional who knows you.'],
  professional: ['Professional information', ''],
};
export const cat = s => CATEGORIES.find(c => c.slug === s);
export const ser = s => SERIES.find(c => c.slug === s);
