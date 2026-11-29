// Everything about the cottages: the schedule, the floors, the photo essay, the story and the FAQ.
// Photo names are files in assets/photos without the extension.

export const schedule = [
  ['Bedrooms', '3'],
  ['Bathrooms', '3'],
  ['Living room', '1'],
  ['Dining room', '1'],
  ['Study', '1'],
  ['Staff quarter', '1'],
  ['Parking', '1'],
  ['Built-up area', '3,600 sq ft'],
]

// Read off the architect's floor plans.
export const floors = [
  {
    name: 'Ground floor',
    plan: 'plan-ground-floor',
    summary: 'The entrance lobby, with a study desk beside the stairs, opens onto a patio across the front. On either side are the two large bedrooms, each with a bay window and its own bathroom. The staff quarter is at the back.',
    rooms: [
      ['Lobby and study', '11′3″ × 18′9″'],
      ['Bedroom 2, with bath', '12′8″ × 20′9″'],
      ['Bedroom 3, with bath', '12′8″ × 20′9″'],
      ['Staff room, with bath and kitchenette', '11′0″ × 7′0″'],
      ['Patio', '39′0″ × 8′0″'],
    ],
  },
  {
    name: 'First floor',
    plan: 'plan-first-floor',
    summary: 'The living room, dining room and kitchen sit upstairs under the roof, where the light and the view are, with the third bedroom and a balcony the full width of the house.',
    rooms: [
      ['Living room', '12′8″ × 22′9″'],
      ['Dining room', '11′3″ × 9′8″'],
      ['Kitchen', '12′8″ × 9′6″'],
      ['Bedroom 1, with bath', '12′8″ × 12′9″'],
      ['Balcony', '39′0″ × 6′6″'],
    ],
  },
]

// The photo essay on the Dak Bungalows page, in the order of a walk through the house.
export const rooms = [
  { photos: ['dsc04212-hdr1', 'dji-0191-copy31'], caption: 'Each cottage sits on the old terraces, among the pines, facing down the valley.' },
  { photos: ['dsc03973-hdr-copy1', 'dji-01911'], caption: 'Outside: Kumaoni stonework, timber posts and a red tin roof, in the manner of the old hill cottages.' },
  { photos: ['dsc04044-hdr', 'dsc04024-hdr'], caption: 'The verandah runs the width of the house under a timber ceiling, with the hills in front of it.' },
  { photos: ['dsc04098-hdr', 'dsc04053-hdr', 'dsc04047-hdr'], caption: 'A polished timber staircase climbs from the lobby to the living rooms, under a skylight in the roof.' },
  { photos: ['dsc03943-hdr', 'dsc04003-hdr'], caption: 'The two large bedrooms are downstairs, away from the noise. Each has a bay window onto the patio and its own bathroom.' },
  { photos: ['dsc04015-hdr'], caption: 'The second downstairs bedroom, in dusty rose and grey.' },
  { photos: ['dsc04089-hdr', 'dsc04095-hdr'], caption: 'Upstairs, the living room sits under the pitched roof, with glass doors out to the balcony.' },
  { photos: ['dsc04083-hdr', 'dsc04068-hdr-1'], caption: 'A kitchen in teal tile and dark wood, and the dining table under a roof window.' },
  { photos: ['dsc04125-hdr1'], caption: 'The balcony looks out over the valley, and on a clear day, to the snows.' },
  { photos: ['dsc04119-hdr1', 'dsc04107-hdr'], caption: 'The third bedroom is upstairs under the eaves, with a four-poster bed and a desk by the window.' },
  { photos: ['oxpx9400'], caption: 'Evening over the ridge. Much of the land between the cottages has been left as it was.' },
]

// The founder's note from the original site, lightly edited.
export const story = [
  'I have spent many happy days, growing up, in and around old British and pahadi cottages, forest guest houses and dak bungalows in the hills. That is why it has always been a dream to build something that took inspiration from those British and Kumaoni pahadi styles.',
  'The old British cottages had two things I loved, among several others. Airy rooms with plenty of space for entertaining, and spaces open to the outdoors: perfect for unhurried conversations with guests over brunches, high teas and dinners. Yet the bedrooms were away from the noise. Cosy, with large windows for reading, writing or just gazing.',
  'The Dak Bungalows are at Mauna, a small village away from the crowded hill stations, on a road going nowhere important. Each cottage is well distanced from the next, for privacy and quiet. A lot of the land in between has been left open and untouched, much as we first saw it.',
  'I want The Dak Bungalows to feel as if they were part of the land and one with the mountain, like the old cottages: catching the wind and the sun as the land would have done naturally.',
  'I hope you have a bit of hill in you!',
]

export const faqs = [
  {
    q: 'How many cottages are there?',
    a: 'Six, on land that could have taken twelve. Each one stands well apart from the next, reached by a shared private driveway.',
  },
  {
    q: 'How big is each cottage?',
    a: 'About 3,600 sq ft over two floors: three bedrooms with their own bathrooms, a living room, a dining room, a kitchen, a study, a staff quarter and parking.',
  },
  {
    q: 'Where is Mauna?',
    a: 'In the Kumaon hills of Uttarakhand, about 25 km from Almora. The nearest railway station is Kathgodam and the nearest airport is Pantnagar.',
  },
  {
    q: 'What does a cottage cost?',
    a: 'Send an enquiry or call us and we will share current prices and which cottages are available.',
  },
  {
    q: 'Can I come and see them?',
    a: 'Yes. Tell us when you would like to come up, through the enquiry form or by phone, and we will set a time.',
  },
]
