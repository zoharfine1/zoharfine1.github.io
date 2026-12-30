/* Arkia case study content (from the Figma case study by Zohar Fine and Lior Rom).
   Text in [square brackets] is a placeholder: replace it with the real text. */
CASE({
  slug: 'arkia',
  name: 'Arkia',
  tags: 'Web Design · Redesign',
  // small note under the opening text
  disclaimer: 'Student project. I have no connection to Arkia, and this work was not made for or approved by the airline. The Arkia name and logo belong to their owner.',
  oneLiner: 'Booking a trip shouldn’t need a second opinion. This redesign of the Arkia website brings flights, packages and prices into one clear path, on desktop and mobile.',

  brand: { a: '#A1298E', b: '#802173', accent: '#802173', ink: '#FFFFFF', cards: { strong: '#802173', glow: '#D79BCB', font: "'Plus Jakarta Sans',sans-serif" } },

  hero: { image: 'img/work/arkia/ark_hero.webp', wide: true, alt: 'The redesigned Arkia website on a laptop and a phone', logo: 'img/work/arkia/ark_logo_white.webp' },

  meta: [
    { label: 'Role',     value: 'Co-Lead UX/UI Designer' },
    { label: 'Team',     value: 'With Lior Rom' },
    { label: 'Platform', value: 'Responsive website' },
    { label: 'Tools',    value: 'Figma, Photoshop' },
    { label: 'Year',     value: '2026' },
    { label: 'Duration', value: '~1 month' }
  ],

  overview: {
    title: 'From endless options to one clear trip',
    challenge: 'Travellers move between chaotic booking sites and scattered deals. The result: decision fatigue, wasted time and missed trips.',
    solution:  'A simple, step-by-step booking path with the best deals up front, clear prices and an AI assistant that is always one tap away.',
    role:      'End-to-end UX/UI together with Lior Rom: research, wireframing, visual design and interactive prototyping.',
    film: { src: 'img/work/arkia/ark_film.mp4', poster: 'img/work/arkia/ark_film.jpg', label: 'The redesigned Arkia website, from the home page to the trip summary', wide: true },
    clips: [
      { at: 0,    label: 'Where to?',            caption: 'One search box right at the top, then the season’s best deals.' },
      { at: 8.1,  label: 'Pick the dates',       caption: 'Prices sit inside the calendar, and the cheapest days are green.' },
      { at: 12.5, label: 'Choose a package',     caption: 'Flight, hotel and transfers on one card, with one price.' },
      { at: 16.2, label: 'Get to know the city', caption: 'Food, transport and local tips, without leaving the site.' },
      { at: 22.3, label: 'Check the trip',       caption: 'Everything in one summary before paying.' }
    ]
  },

  research: {
    title: 'No surprises before you pay',
    // numbers: Google Forms survey, June 2026, 42 answers (raw file stays private, not in the repo)
    text: [
      'We surveyed 42 people, from age 18 to over 65, about how they book trips. Almost half had already bought from Arkia.',
      'Several had put off or given up a booking because the price jumped at the end, or because it wasn’t clear what the ticket includes. They need to see **the full picture before they pay**.'
    ],
    carousel: {
      cards: [
        { stat: '2.6', unit: '/5', statLabel: 'For Arkia’s dates and prices', text: 'Every date was a separate box with its own photo. We replaced them all with one price calendar.' },
        { stat: '79', statLabel: 'Look for a flight abroad', text: '33 of 42 marked it as relevant to them, so it became the default search.' },
        { top: 'Luggage is the filter people **can’t do without**.', ring: 83, text: '35 of 42 called it a must. Every flight now shows which bags are included.' },
        { mid: 'Booking is rarely a solo task: 38 of 42 travel with **a partner, family or friends**.', glow: 'bottom' },
        { top: 'Users expect AI to act as a **smart deal finder**.', ring: 60, text: '25 of 42 would ask it for cheaper flights. 10 don’t trust virtual agents, so it stays optional.' },
        { stat: '50', statLabel: 'Book on their phone', text: 'The other half use a computer, so the site has to work equally well on both.' }
      ]
    },
    more: {
      label: 'Meet the persona',
      persona: 'img/work/arkia/ark_persona.webp',
      personaFace: 'img/work/arkia/ark_persona_face.webp',
      personaAlt: 'Rachel Levi, 63, the Arkia persona, at her laptop with the family passports',
      text: 'Rachel Levi, 63, is a semi-retired teacher from Ra’anana. She is booking a trip to Rome for her whole extended family, and worries that one small mistake in her grandchildren’s details could ruin everything.',
      lists: [
        { title: 'Goals', items: ['Book one trip for 9 passengers', 'Seat the whole family together', 'Get the luggage right: large and small bags'] },
        { title: 'Personality', items: ['Methodical: checks every detail', 'Patient: takes her time', 'Trusts what friends recommend'] },
        { title: 'What she needs', items: ['One small step at a time', 'Details that are saved along the way', 'A clear summary before she pays'] }
      ]
    }
  },

  process: {
    title: 'Fewer decisions at every step',
    text: 'Instead of a page full of choices, the booking moves in one line: where, when, who, and then the right offers. Each screen started as a grey wireframe, so we could fix the order before adding colour.',
    steps: [
      { title: 'Research', items: ['User survey', 'Key insights'] },
      { title: 'Define', items: ['Problem statement', 'Persona'] },
      { title: 'Ideation', items: ['User flow', 'Wireframes'] },
      { title: 'Design', items: ['Desktop pages', 'Mobile version', 'Interactive prototype'] }
    ],
    web: true,     // desktop pages, no phone frame
    reveal: true,
    screens: [
      { name: 'Home', before: { src: 'img/work/arkia/ark_wire_home.webp', label: 'UX wireframe' }, after: { src: 'img/work/arkia/ark_ui_home.webp', label: 'Final UI' } },
      { name: 'Destination', before: { src: 'img/work/arkia/ark_wire_dest.webp', label: 'UX wireframe' }, after: { src: 'img/work/arkia/ark_ui_dest.webp', label: 'Final UI' } },
      { name: 'Trip summary', before: { src: 'img/work/arkia/ark_wire_sum.webp', label: 'UX wireframe' }, after: { src: 'img/work/arkia/ark_ui_sum.webp', label: 'Final UI' } }
    ],
    more: {
      label: 'See the user flow',
      text: 'Rachel’s path from the home page to a confirmed flight. Her details are saved at every step, so she can stop and come back without starting over.',
      pan: 'img/work/arkia/ark_userflow.webp',
      panZoom: true,
      panPopup: true,
      panAlt: 'Arkia user flow: from choosing a flight, through filters, fares and passenger details, to payment and confirmation'
    }
  },

  branding: {
    label: 'Visual language',
    title: 'Arkia’s colours, used with restraint',
    text: 'The logo and the bright stripes already belong to Arkia. We kept them for small moments, and let two colours lead: magenta for actions, blue for navigation and prices.',
    videos: [
      { src: 'img/work/arkia/ark_logo_card.webp', alt: 'The Arkia logo in white on magenta', bg: '#802173' },
      { src: 'img/work/arkia/ark_tail.webp', alt: 'The striped tail of an Arkia plane above the clouds, from the home page', bg: '#7DB4DF' }
    ],
    colors: [
      { hex: '#A1298E', name: 'Magenta' },
      { hex: '#0A57A2', name: 'Blue' },
      { hex: '#F7F5F5', name: 'Off-white' },
      { hex: '#232323', name: 'Ink' }
    ],
    fonts: [
      { name: 'Segoe UI Bold', role: 'Headlines', family: 'Open Sans', stack: "'Segoe UI'", weight: 700 },
      { name: 'Segoe UI Regular', role: 'Body text', family: 'Open Sans', stack: "'Segoe UI'", weight: 400 }
    ],
    applied: [
      { src: 'img/work/arkia/ark_components.webp', alt: 'Arkia UI components: search box, price calendar, package card, trip summary, flight details, club sign-up and the assistant button', wide: true }
    ]
  },

  final: {
    title: 'Fly smarter, discover more',
    lead: 'img/work/arkia/ark_lead.webp',
    leadAlt: 'The Arkia home page on a laptop, on a desk by a window',
    mosaic: [
      { src: 'img/work/arkia/ark_young.webp', alt: 'The Arkia website open on a laptop and a phone at the same time', pos: '100% 50%' },
      { src: 'img/work/arkia/ark_imac.webp', alt: 'The Arkia home page on a desktop computer in an office', pos: '20% 60%' },
      { src: 'img/work/arkia/ark_evening.webp', alt: 'The Tokyo page on a laptop, next to an Arkia mug', pos: '80% 40%' },
      { src: 'img/work/arkia/ark_couple.webp', alt: 'Two people planning a trip to Tokyo on the Arkia website', pos: '45% 50%' }
    ],
    gallery: [
      { src: 'img/work/arkia/ark_mobile.webp', alt: 'Three Arkia mobile screens: the home page, the Tokyo page with the price calendar, and the hotel details with the total price', wide: true, label: 'Mobile', caption: 'The same path on a phone: search, pick the dates, check the full price.' }
    ]
  },

  results: {
    label: 'Reflection',
    title: 'What I’m taking into the next project',
    boxTitle: '',
    learnings: [
      { title: 'The hardest part', text: 'Letting go of the original design while we were thinking, and still keeping all of the page’s content.' },
      { title: 'What changed along the way', text: 'The package cards were crowded and heavy. We replaced extra text with icons, so the eye goes straight to what matters.' },
      { title: 'What I’d do next', text: 'Replace and improve the photos. On the real site, many of them repeat again and again.' }
    ]
  }
});
