/* Hatzrif case study content (from the brand presentation by Zohar Fine).
   Text in [square brackets] is a placeholder: replace it with the real text. */
CASE({
  slug: 'hatzrif',
  name: 'Hatzrif',
  tags: 'Branding · Social Media',
  oneLiner: 'A neighbourhood café in Be’er Sheva, a second home for students and locals. The new identity pours its name, atmosphere and coffee into one hand-drawn cup.',

  // small note under the opening text
  disclaimer: 'A solo project for a real café, shown with the owner’s approval. The café did not put the designs into use, so the images are mockups.',

  brand: { a: '#F7AA41', b: '#E58E1F', accent: '#4B6742', ink: '#141414' },

  hero: { image: 'img/work/hatzrif/hz_hero.webp', hand: true, alt: 'A hand holding a green Hatzrif takeaway cup with the orange logo', logo: 'img/work/hatzrif_logo_real_cream.svg' },

  meta: [
    { label: 'Role',   value: 'Brand Designer' },
    { label: 'Client', value: 'Café in Be’er Sheva' },
    { label: 'Tools',  value: 'Illustrator, Photoshop' },
    { label: 'Team',   value: 'Solo project' },
    { label: 'Year',   value: '2026' },
    { label: 'Duration', value: '~2 months' }
  ],

  overview: {
    title: 'Coffee, food and a place to stay',
    challenge: 'Hatzrif wanted a fresh logo and a look that would reach beyond students: young families, and the tech workers who have started coming to the city.',
    solution:  'One cup-shaped logo, three warm colours and a set of hand-drawn icons that work on everything, from the menu to the street.',
    role:      'Everything, from the brief to the final files: logo, colours, typography, icons, menu, posters and social posts.'
  },

  research: {
    label: 'Brief',
    title: 'Light, young and never heavy',
    text: 'It started with a questionnaire for the owner. Three of the answers set the direction.',
    insights: [
      { title: 'A pleasant feeling', text: 'Asked what the brand should make people feel, the owner chose one word: pleasant. So the lines are soft and there are no sharp corners.' },
      { title: 'Fresh and plant-based', text: 'Fresh ingredients, vegan options and care for the environment. That is where the green comes from.' },
      { title: 'Students and young families', text: 'People come to study, work and meet. The brand speaks to them with humour, not with offers alone.' }
    ]
  },

  process: {
    title: 'Letters that became a cup',
    text: 'At first the letters sat inside a cup. In the final logo, they are the cup.',
    stages: [
      { src: 'img/work/hatzrif/hz_logo_1.webp', alt: 'First sketch: the name inside an orange cup on a saucer', title: 'Letters inside a cup', text: 'The first idea: the name fills a drawn cup.' },
      { src: 'img/work/hatzrif/hz_logo_2.webp', alt: 'Second version: the letters form the cup, with leaves and a saucer', title: 'Letters are the cup', text: 'The last letter turns into the handle. Leaves and a saucer finish it.' },
      { src: 'img/work/hatzrif/hz_logo_3.webp', alt: 'Final logo: only the letters and the rim of the cup', title: 'Only what’s needed', text: 'Without the leaves and the saucer it is still a cup, and it reads better when small.' }
    ],
    page: true,
    compareTitle: 'The menu went through the same clean-up',
    compareText: 'Every category had its own frame, shape and colour. In the new version one background and thin lines do the work, so the eye goes to the text.',
    before: { src: 'img/work/hatzrif/hz_menu_v1.webp', label: 'First version' },
    after:  { src: 'img/work/hatzrif/hz_menu_v2.webp', label: 'Final menu' }
  },

  branding: {
    title: 'Warm like the desert, fresh like a leaf',
    text: 'Orange brings energy and appetite, green stands for fresh plant-based food, and a soft cream lets both of them breathe.',
    videos: [
      { src: 'img/work/hatzrif/hz_words.mp4', poster: 'img/work/hatzrif/hz_words.jpg', wide: true, alt: 'The Hatzrif logo next to changing brand words: welcoming, vibe, plant-based, community, cozy', bg: '#4B6742' },
      { src: 'img/work/hatzrif/hz_colors.mp4', poster: 'img/work/hatzrif/hz_colors.jpg', wide: true, ratio: '1840/880', alt: 'The three brand colours with the photos that inspired them: desert sunset, forest green and soy milk', bg: '#F9F4E8' }
    ],
    colors: [
      { hex: '#F7AA41', name: 'Desert Sunset' },
      { hex: '#4B6742', name: 'Forest Green' },
      { hex: '#F9F4E8', name: 'Soy Milk' }
    ],
    fonts: [
      { name: 'Fredoka Bold', role: 'Headlines', family: 'Fredoka', weight: 700 },
      { name: 'Irohamaru Medium', role: 'Body text', family: 'M PLUS 1p', stack: "'Irohamaru'", weight: 500 }
    ],
    applied: [
      { src: 'img/work/hatzrif/hz_icons.webp', alt: 'Hand-drawn icons around the Hatzrif logo: coffee, cold drink, salad, leaves, bread, sauce, beer, cookie and gluten free', caption: 'The icons are drawn with the same uneven line as the logo.', wide: true }
    ]
  },

  final: {
    title: 'From the cup to the street',
    lead: 'img/work/hatzrif/hz_posters.webp',
    leadAlt: 'Three Hatzrif posters on a concrete wall, for coffee, salad and a sandwich',
    leadLabel: 'Posters',
    leadCaption: 'Each headline is a Hebrew play on words for tired students. “Salad in the head”, for example, means a complete mess.',
    mosaic: [
      { src: 'img/work/hatzrif/hz_window.webp', alt: 'The logo on both windows of a café front', pos: '50% 40%' },
      { src: 'img/work/hatzrif/hz_shirt.webp', alt: 'The logo embroidered on a green T-shirt', pos: '50% 42%' },
      { src: 'img/work/hatzrif/hz_team.webp', alt: 'Two baristas in green shirts and dark aprons with the logo', pos: '40% 50%' },
      { src: 'img/work/hatzrif/hz_bucket.webp', alt: 'A green cutlery bucket with the logo and table number 22' },
      { src: 'img/work/hatzrif/hz_sign.webp', alt: 'A round green sign with the orange logo', pos: '75% 50%' },
      { src: 'img/work/hatzrif/hz_rollup.webp', alt: 'A roll-up banner for a sandwich offer outside the café', pos: '50% 40%' }
    ],
    gallery: [
      { src: 'img/work/hatzrif/hz_menu.webp', alt: 'The folded menu open on a wooden table, orange cover and green inside', wide: true, label: 'Menu', caption: 'An orange cover and a green inside, with the icons enlarged into a quiet pattern.' },
      { src: 'img/work/hatzrif/hz_flyer.webp', alt: 'A flyer with a cut-out window, held up on the street so the view completes the photo', wide: true, label: 'Street flyer', caption: '“Photograph what’s missing”: people hold up the cut-out window, complete the picture and may win a prize.' },
      { src: 'img/work/hatzrif/hz_posts.webp', alt: 'Two Instagram posts, coffee and salad, with white hand-drawn lines over the photos', wide: true, label: 'Social posts', caption: 'White hand-drawn lines continue the icons over the photos.' }
    ]
  },

  results: {
    label: 'Reflection',
    title: 'What I’m taking into the next project',
    boxTitle: '',
    learnings: [
      { title: 'The hardest part', text: 'The logo. Turning a good idea into a mark that suits the café and is still easy to read.' },
      { title: 'What changed along the way', text: 'Mostly the logo. It went through many versions before the letters and the cup became one shape.' },
      { title: 'What I’d do next time', text: 'Collect more material before I start, especially good photos of the café and the place itself.' }
    ]
  }
});
