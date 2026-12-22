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
    text: 'We ran user surveys with young renters to understand how they search today, what slows them down and what they expect from AI.',
    insights: [
      { stat: '72%', title: 'The current search is lengthy and inefficient', text: 'Of renters spend over a month (and up to 6 months) searching for their current apartment.' },
      { title: 'House hunting spills over into personal time', text: 'Renters feel it turns into an exhausting second job, consuming their evenings and weekends.' },
      { stat: '88%', title: 'Users expect AI to be a smart deal finder, not just a chatbot', text: '22 of 25 respondents want real-time alerts for listings that strictly match their budget.' }
    ],
    video: 'img/work/smartmove/sm_v_insights.mp4', videoPoster: 'img/work/smartmove/sm_v_insights.jpg', videoRatio: '1220/768', videoAlt: 'Problem statement and insight cards animation',
    source: 'Insights gathered from user surveys.',
    more: {
      label: 'Meet the persona',
      text: 'Maya Cohen, 23, is relocating to northern Israel to live on her own for the first time.',
      lists: [
        { title: 'Motivations', items: ['Live independently, without roommates', 'An active urban life near malls, supermarkets and restaurants', 'A clear, visual search with smart assistance'] },
        { title: 'Pain points', items: ['Cluttered UI and low-quality, outdated listing photos', 'Unresponsive landlords and agents delay viewings', 'No quick neighbourhood insights'] },
        { title: 'Needs', items: ['A clean, minimal UI with high-resolution images', 'An AI assistant that searches, clarifies and books viewings', 'A lifestyle map showing nearby amenities at a glance'] }
      ],
      images: ['img/work/smartmove/sm_persona.webp', 'img/work/smartmove/sm_hand.webp']
    }
  },

  process: {
    title: 'From research to a conversation-first product',
    text: 'We worked in four phases, from mapping how renters search today to a tested, high-fidelity prototype. The core decision: replace filters and endless scrolling with a conversation.',
    steps: [
      { title: 'Research & Discovery', items: ['User interviews', 'Deceptive listing analysis', 'User personas', 'User journey mapping'] },
      { title: 'Concept Design & Logic', items: ['Market benchmarking', 'AI matching logic', 'Information architecture', 'Smart search flows'] },
      { title: 'Ideation & Characteristics', items: ['Design principles', 'AI mechanics & flow specs', 'Feature functionality', 'Low-fi wireframes'] },
      { title: 'Detailed Design & Solution', items: ['Design system & components', 'UI design (high-fi)', 'Interactive prototyping', 'Usability testing'] }
    ],
    phone: true,   // tall phone-screen slider
    // each screen = one wireframe/final pair; tabs above the slider switch between them
    reveal: true,  // true = row of UX screens that turn into UI on hover; false = tabs + slider
    screens: [
      { name: 'Home',  before: { src: 'img/work/smartmove/sm_wire_home.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_home.webp', label: 'Final UI' } },
      { name: 'Chat',  before: { src: 'img/work/smartmove/sm_wire_chat.webp', label: 'UX wireframe' }, after: { src: 'img/work/smartmove/sm_ui_chat.webp', label: 'Final UI' } }
    ],
    more: {
      label: 'See the user flow',
      text: 'The user describes what they want in the chat, the AI analyses it and returns matching listings, and an automated bot contacts landlords and books viewings.',
      images: ['img/work/smartmove/sm_userflow.webp']
    }
  },

  branding: {
    title: 'A home, a spark of AI and a friendly wordmark',
    text: 'The logo joins three ideas: the roof of a home, the four-point spark that stands for AI, and a soft rounded wordmark. The palette moves from calm navy to light sky blue, set in Rubik.',
    image: 'img/work/smartmove/sm_logo_build.webp',
    imageAlt: 'House + AI spark + SmartMove wordmark = the Smartmove logo',
    videos: [
      { src: 'img/work/smartmove/sm_v_logo.mp4', poster: 'img/work/smartmove/sm_v_logo.jpg', alt: 'Smartmove logo animation on the brand gradient', bg: 'linear-gradient(135deg,#4BC1ED,#5B6FD4)' },
      { src: 'img/work/smartmove/sm_v_logo_white.mp4', poster: 'img/work/smartmove/sm_v_logo_white.jpg', alt: 'Smartmove logo animation on white', bg: '#fff' }
    ],
    logo: 'img/work/smartmove_logo.svg',
    colors: [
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
    ]
  },

  final: {
    title: 'Just talk. Smartmove builds the perfect match',
    text: 'Finding a home is finally effortless. The AI analyses every listing against your conversation and turns vague wants into a short list of verified places.',
    // short muted loops shown in a phone frame (MP4 H.264, cropped to the phone)
    clips: [
      { src: 'img/work/smartmove/sm_v_onboarding.mp4', poster: 'img/work/smartmove/sm_v_onboarding.jpg', label: 'Onboarding', caption: 'Three calm screens that explain the idea before the first search.' },
      { src: 'img/work/smartmove/sm_v_search.mp4', poster: 'img/work/smartmove/sm_v_search.jpg', label: 'Search', caption: 'Describe the home you want in your own words, and the matches arrive.' },
      { src: 'img/work/smartmove/sm_v_flow.mp4', poster: 'img/work/smartmove/sm_v_flow.jpg', label: 'From match to message', caption: 'Open a listing, read the AI insights and contact the landlord in one flow.' },
      { src: 'img/work/smartmove/sm_v_walkthrough.mp4', poster: 'img/work/smartmove/sm_v_walkthrough.jpg', label: 'Full walkthrough', caption: 'From the first screen to a signed contract: viewing, calendar and documents.' }
    ],
    gallery: [
      { src: 'img/work/smartmove/sm_search.webp', wide: true, label: 'Search' },
      { src: 'img/work/smartmove/sm_onboarding.webp', label: 'Onboarding', caption: 'Your ideal home begins with a conversation. Just speak or text, and Smartmove finds your apartment and handles the rest.' },
      { src: 'img/work/smartmove/sm_analysis.webp', label: 'Listing page', caption: 'Where home search moves at the speed of AI.' },
      { src: 'img/work/smartmove/sm_ai_insights.webp', wide: true, label: 'AI insights', caption: 'Match score, commute fit and budget health, explained in plain words.' },
      { src: 'img/work/smartmove/sm_sofa.webp', label: 'Viewings', caption: 'Book a viewing straight from the landlord’s calendar.' },
      { src: 'img/work/smartmove/sm_components.webp', label: 'Components', caption: 'A friendly component kit built around the chat.' },
      { src: 'img/work/smartmove/sm_happy.webp', wide: true, label: 'The happy end', caption: 'You’ve got an apartment!' }
    ],
    prototype: [
      { url: 'https://www.figma.com/proto/2V9rICzMjFud35shDCf5qe/smartmove?node-id=307-4135&starting-point-node-id=307%3A4135&scaling=scale-down&content-scaling=fixed', label: 'Try the full app' },
      { url: 'https://www.figma.com/proto/2V9rICzMjFud35shDCf5qe/smartmove?node-id=465-20500&starting-point-node-id=465%3A20500&scaling=scale-down&content-scaling=fixed', label: 'Try the onboarding' }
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
