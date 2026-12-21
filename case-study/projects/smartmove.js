/* Smartmove case study content.
   Text in [square brackets] is a placeholder: replace it with the real text from Figma.
   Delete a whole section (e.g. research) and it simply disappears from the page. */
CASE({
  slug: 'smartmove',
  name: 'Smartmove',
  tags: 'App Design · Branding',
  oneLiner: '[One sentence: what Smartmove is and who it helps. e.g. An app that matches renters with apartments that fit their life.]',

  // brand colours: a + b make the gradient, accent = readable on sand (numbers, progress), ink = text on the gradient
  brand: { a: '#4AC6EE', b: '#5C70D6', accent: '#4E5FD0', ink: '#FFFFFF' },

  hero: { image: 'img/work/smartmove_phone_side.webp', alt: 'Smartmove app on a phone', logo: 'img/work/smartmove_logo.svg' },

  meta: [
    { label: 'Role',     value: '[UX/UI & Brand Designer]' },
    { label: 'Year',     value: '[2025]' },
    { label: 'Tools',    value: '[Figma, Illustrator]' },
    { label: 'Duration', value: '[8 weeks]' }
  ],

  overview: {
    title: '[The project in one short headline]',
    challenge: '[What was the problem? 1–2 sentences.]',
    solution:  '[What did you make? 1–2 sentences.]',
    role:      '[What exactly did you do? Research, UX, UI, branding…]'
  },

  research: {
    title: '[What I learned about the users]',
    text: '[2–3 sentences: who the users are and what you checked: interviews, survey, competitors.]',
    insights: [
      '[Insight 1: a short, clear finding]',
      '[Insight 2: a short, clear finding]',
      '[Insight 3: a short, clear finding]'
    ],
    more: {
      label: 'Read the full research',
      text: '[The deep dive for curious readers: personas, user journey, competitor analysis.]',
      images: ['[Persona from Figma]', '[User journey from Figma]']
    }
  },

  process: {
    title: '[From grey wireframes to the final screens]',
    text: '[2–3 sentences about how the design evolved and one key decision you made.]',
    steps: ['Discover', 'Define', 'Wireframe', 'Design', 'Test'],
    before: { src: 'img/work/smartmove_mockup_1.webp', label: 'UX wireframe', placeholder: true },
    after:  { src: 'img/work/smartmove_mockup_1.webp', label: 'Final UI' }
  },

  branding: {
    title: '[A brand that feels light and trustworthy]',
    text: '[2 sentences about the brand idea: the roof in the S, the soft gradient…]',
    logo: 'img/work/smartmove_logo.svg',
    colors: [
      { hex: '#4AC6EE', name: '[Sky]' },
      { hex: '#5C70D6', name: '[Indigo]' },
      { hex: '#FFFFFF', name: '[White]' },
      { hex: '#1E2240', name: '[Night]' }
    ],
    fonts: [
      { name: '[Headline font]', role: 'Headlines' },
      { name: '[Body font]',     role: 'Body text' }
    ]
  },

  final: {
    title: '[The final design]',
    text: '[1–2 sentences: what the user can do now.]',
    gallery: [
      { src: 'img/work/smartmove_mockup_1.webp', wide: true },
      { src: 'img/work/smartmove_mockup_2.webp' },
      { src: 'img/work/smartmove_mockup_3.webp' }
    ],
    prototype: { url: '', label: 'Try the prototype' }   // paste the Figma prototype link in url
  },

  results: {
    title: '[What came out of it]',
    stats: [
      { value: 85, suffix: '%', label: '[Match score shown to users]' },
      { value: 12, suffix: '',  label: '[Screens designed]' },
      { value: 5,  suffix: '',  label: '[Usability tests]' }
    ],
    learnings: [
      '[Learning 1: what you would keep doing]',
      '[Learning 2: what you would do differently next time]'
    ]
  }
});
