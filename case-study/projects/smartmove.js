/* Smartmove case study content (from Zohar's Figma case study).
   Text in [square brackets] is a placeholder: replace it with the real text.
   Delete a whole section (e.g. research) and it simply disappears from the page. */
CASE({
  slug: 'smartmove',
  name: 'Smartmove',
  tags: 'App Design · Branding',
  oneLiner: 'Finding a home shouldn’t feel like a full-time job. Smartmove simplifies apartment and roommate hunting with smart matching based on lifestyle, budget and compatibility.',

  // brand colours: a + b make the gradient, accent = readable on sand (numbers, progress), ink = text on the gradient
  brand: { a: '#4BC1ED', b: '#5B6FD4', accent: '#4E5FD0', ink: '#FFFFFF' },

  hero: { image: 'img/work/smartmove_phone_side.webp', alt: 'Smartmove app on a phone', logo: 'img/work/smartmove_logo.svg' },

  meta: [
    { label: 'Role',     value: 'Co-Lead UX/UI Designer' },
    { label: 'Team',     value: 'With Lior Rom' },
    { label: 'Platform', value: 'iOS · Mobile' },
    { label: 'Tools',    value: 'Figma, Illustrator, After Effects' },
    { label: 'Year',     value: '2026' },
    { label: 'Duration', value: '~1 month' }
  ],

  overview: {
    title: 'An AI assistant that turns apartment hunting into one conversation',
    challenge: 'Young renters aged 20–35 juggle chaotic social media feeds and endless group chats to find a home. The result: search fatigue, wasted time and poor living matches.',
    solution:  'Smartmove, an AI-driven assistant that streamlines the search, removes visual noise and instantly matches you with verified listings and compatible roommates.',
    role:      'End-to-end UX/UI together with Lior Rom: research, wireframing, visual design and interactive prototyping.'
  },

  research: {
    title: 'Searching for a home had become a second job',
    text: [
      'From the start, we designed Smartmove for young renters aged 20–35. We surveyed 25 people about how they look for a home and focused on what this group told us.',
      'In short: most of them spent over a month searching for their current apartment, and the hunt ate into their evenings. Above all, they want **a home that fits the way they live**, and a smart assistant that finds it for them.'
    ],
    // insight cards from the survey (slide by themselves)
    carousel: {
      cards: [
        { top: 'The current search process is lengthy and inefficient, causing severe search fatigue.', stat: '72', text: 'Of renters spend over a month (and up to 6 months) searching for their current apartment.' },
        { top: 'Searching for a home constantly **spills over** into personal time', text: 'Renters feel that apartment hunting turns into an exhausting second job, consuming their evenings and weekends.', glow: 'corner' },
        { top: 'Users expect AI features to act as a **smart deal finder**, not just a chatbot.', ring: 88, text: '22 out of 25 respondents want real-time notifications for high-value listings that strictly match their exact budget.' },
        { mid: 'Current search platforms break user trust through deceptive content, cluttered layouts, and dead-end communication.', glow: 'bottom' },
        { stat: '80', statLabel: 'Active Renters', text: '80% of survey respondents currently live in rented housing, validating direct alignment with our core user base.' }
      ]
    },
    more: {
      label: 'Meet the persona',
      text: 'Maya Cohen, 23, is moving to northern Israel to live on her own for the first time. She isn’t just looking for four walls: she wants a place that fits her routine.',
      lists: [
        { title: 'Motivations', items: ['Live independently, without roommates', 'Cafés, a gym and her workplace within a short walk', 'Feel at home from the first week'] },
        { title: 'Pain points', items: ['Cluttered listings with blurry, outdated photos', 'Unresponsive landlords and agents delay viewings', 'No quick way to get to know the neighbourhood'] },
        { title: 'User needs', items: ['A calm, uncluttered app with sharp, up-to-date photos', 'An AI assistant that searches, clarifies and books viewings', 'A lifestyle map showing nearby amenities at a glance'] }
      ],
      persona: 'img/work/smartmove/sm_persona_photo.webp',
      personaAlt: 'Maya Cohen, 23, the Smartmove persona'
    }
  },

  process: {
    title: 'From research to a conversation-first product',
    text: 'We worked in four phases, from mapping how renters search today to a tested, high-fidelity prototype. The core decision: replace filters and endless scrolling with a conversation.',
    steps: [
      { title: 'Research', items: ['User interviews', 'Listing analysis', 'Personas & journeys'] },
      { title: 'Concept', items: ['Benchmarking', 'AI matching logic', 'Information architecture'] },
      { title: 'Ideation', items: ['Design principles', 'AI flow specs', 'Low-fi wireframes'] },
      { title: 'Design', items: ['Design system', 'Hi-fi UI & prototype', 'Usability testing'] }
    ],
    phone: true,   // tall phone-screen slider
    // each screen = one wireframe/final pair; tabs above the slider switch between them
    reveal: true,  // true = row of UX screens that turn into UI on hover; false = tabs + slider
    screens: [
      { name: 'Home',  before: { src: 'img/work/smartmove/sm_wire_home.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_home.webp', label: 'Final UI' } },
      { name: 'Chat',  before: { src: 'img/work/smartmove/sm_wire_chat.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_chat.webp', label: 'Final UI' } },
      { name: 'Profile', before: { src: 'img/work/smartmove/sm_wire_profile.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_profile.webp', label: 'Final UI' } },
      { name: 'Calendar', before: { src: 'img/work/smartmove/sm_wire_calendar.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_calendar.webp', label: 'Final UI' } }
    ],
    more: {
      label: 'See the user flow',
      text: 'The user describes what they want in the chat, the AI analyses it and returns matching listings, and an automated bot contacts landlords and books viewings.',
      pan: 'img/work/smartmove/sm_userflow_full.webp?v=1798040101',
      panZoom: true,
      panAlt: 'Full Smartmove user flow: two personas from onboarding through search, viewing, contract and move-in'
    }
  },

  branding: {
    title: 'A home, a spark of AI and a friendly wordmark',
    text: 'The logo joins three ideas: the roof of a home, the four-point spark that stands for AI, and a soft rounded wordmark. The palette moves from calm navy to light sky blue, set in Rubik.',
    image: 'img/work/smartmove/sm_logo_build.webp',
    imageAlt: 'House + AI spark + SmartMove wordmark = the Smartmove logo',
    videos: [
      { src: 'img/work/smartmove/sm_logo_anim_brand2.svg', alt: 'Smartmove logo animation on the brand gradient: home, spark of AI, S and the wordmark', bg: '#5B6FD4' },
      { src: 'img/work/smartmove/sm_symbol_card2x.webp', alt: 'The Smartmove symbol: the roof over S and m, on the brand gradient', bg: '#5B6FD4' }
    ],
    logo: 'img/work/smartmove/sm_logo_construction.svg',
    logoFull: true,
    colors: [
      { gradient: ['#4BC1ED', '#5B6FD4'], name: 'Brand gradient' },
      { hex: '#37437F', name: 'Navy' },
      { hex: '#5B6FD4', name: 'Indigo' },
      { hex: '#B3D1FF', name: 'Sky' },
      { hex: '#D8E7FF', name: 'Mist' },
      { hex: '#FFFDF9', name: 'Cream' },
      { hex: '#252525', name: 'Ink' }
    ],
    fonts: [
      { name: 'Rubik SemiBold', role: 'Headlines', family: 'Rubik', weight: 600 },
      { name: 'Rubik Regular',  role: 'Body text', family: 'Rubik', weight: 400 }
    ],
    // the brand at work: boards shown after the type specimens
    applied: [
      { src: 'img/work/smartmove/sm_components.webp', alt: 'Smartmove UI components: chat bubbles, buttons, filter chips, icons and the app home screen', wide: true }
    ]
  },

  final: {
    title: 'Just talk. Smartmove builds the perfect match',
    text: 'Finding a home is finally effortless. The AI analyses every listing against your conversation and turns vague wants into a short list of verified places.',
    // one clip at a time in a phone frame, text list beside it (showcase); last item = live Figma prototype
    lead: 'img/work/smartmove/sm_mock_hand.webp',
    leadAlt: 'A hand holding an iPhone with a Smartmove listing: 85% match, Tel Aviv apartment',
    showcase: true,
    clips: [
      { src: 'img/work/smartmove/sm_v_onboarding2.mp4', poster: 'img/work/smartmove/sm_v_onboarding2.jpg', label: 'Onboarding', caption: 'Three calm screens that explain the idea before the first search.' },
      { src: 'img/work/smartmove/sm_v_search.mp4', poster: 'img/work/smartmove/sm_v_search.jpg', label: 'Search', caption: 'Describe the home you want in your own words, and the matches arrive.' },
      { src: 'img/work/smartmove/sm_v_flow.mp4', poster: 'img/work/smartmove/sm_v_flow.jpg', label: 'From match to message', caption: 'Open a listing, read the AI insights and contact the landlord in one flow.' },
      { proto: 'https://www.figma.com/proto/2V9rICzMjFud35shDCf5qe/smartmove?node-id=307-4135&starting-point-node-id=307%3A4135&scaling=scale-down&content-scaling=fixed&hide-ui=1', label: 'Try it yourself', caption: 'The working prototype, right here. Tap through it like the real app.' }
    ],
    gallery: [
      { src: 'img/work/smartmove/sm_mock_icon.webp', wide: true, label: 'On the home screen', alt: 'The Smartmove app icon on an iPhone home screen' },
      { src: 'img/work/smartmove/sm_search.webp', wide: true, label: 'Search' },
      { src: 'img/work/smartmove/sm_onboarding.webp', label: 'Onboarding', caption: 'Your ideal home begins with a conversation. Just speak or text, and Smartmove finds your apartment and handles the rest.' },
      { src: 'img/work/smartmove/sm_analysis.webp', label: 'Listing page', caption: 'Where home search moves at the speed of AI.' },
      { src: 'img/work/smartmove/sm_ai_insights.webp', wide: true, label: 'AI insights', caption: 'Match score, commute fit and budget health, explained in plain words.' },
      { src: 'img/work/smartmove/sm_sofa.webp', label: 'Viewings', caption: 'Book a viewing straight from the landlord’s calendar.' },
      { src: 'img/work/smartmove/sm_happy.webp', wide: true, label: 'The happy end', caption: 'You’ve got an apartment!' }
    ],
    prototype: [
      { url: 'https://www.figma.com/proto/2V9rICzMjFud35shDCf5qe/smartmove?node-id=307-4135&starting-point-node-id=307%3A4135&scaling=scale-down&content-scaling=fixed', label: 'Try the full app' }
    ]
  },

  results: {
    label: 'Reflection',
    title: 'What I’m taking into the next project',
    boxTitle: '',
    learnings: [
      { title: 'The hardest part', text: 'Fitting a lot of content into one system that still has to feel calm and easy to use.' },
      { title: 'What changed along the way', text: 'Midway we added shortcuts: one tap sends a message we had already written for the user, without leaving the screen.' },
      { title: 'What I’d do next', text: 'Test how people actually use Smartmove: do they use all the features, and do they find what they are looking for faster?' }
    ]
  }
});
