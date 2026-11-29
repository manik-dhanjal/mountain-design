// The projects, in the order they are shown. Figures come from the original site.
//   slug      the page address: /projects/<slug>/
//   tags      short facts shown above the title
//   line      one line for project cards
//   summary   the paragraph beside the title
//   facts     [label, value] pairs
//   hero      the opening photo: name, where to keep in view on wide screens (pos) and on
//             narrow ones (posNarrow), and which top corner the title sits in (side).
//             Photos under 1600px wide open in a frame instead of across the whole screen.
//   cover     the photo on project cards, and where to keep in view when it is cropped
//   photos    [photo name, description] in the order of the gallery
// Photo names are files in assets/photos without the extension.

export const projects = [
  {
    slug: 'the-dak-bungalows',
    name: 'The Dak Bungalows',
    place: 'Mauna, Kumaon',
    tags: ['Mauna, Kumaon', 'Six cottages', 'Our own project'],
    line: 'Six three-bedroom cottages on land that could have taken twelve.',
    summary: 'Six cottages on the old terraces at Mauna, among the pines, on a road going nowhere important. Kumaoni stonework, timber posts and red tin roofs, in the manner of the old hill cottages.',
    facts: [
      ['Cottages', '6, each well apart from the next'],
      ['Each cottage', '3 bedrooms with their own bathrooms'],
      ['Built-up area', '3,600 sq ft'],
      ['Where', 'Mauna, about 25 km from Almora'],
    ],
    hero: { name: 'dsc04209-hdr-1', alt: 'A Dak Bungalow cottage lit up at dusk among the pines', pos: '50% 64%', posNarrow: '0% 50%', side: 'right' },
    cover: { name: 'dsc04209-hdr-1', pos: '26% 50%' },
    photos: [
      ['dji-0191-copy31', 'A cottage on the green terraces, from the air'],
      ['dsc04212-hdr1', 'Lights coming on in a cottage at dusk'],
      ['dsc03982-hdr', 'Gable end with balconies under a red tin roof'],
      ['dsc03973-hdr-copy1', 'Verandah with timber posts, iron railings and hanging lanterns'],
      ['dsc04024-hdr', 'The long verandah looking out to the hills'],
      ['dsc04098-hdr', 'Timber staircase under a skylight, looking down to the dining room'],
      ['dsc04089-hdr', 'Living room under the pitched timber ceiling'],
      ['dsc04083-hdr', 'Kitchen with teal tiles and dark wood cabinets'],
      ['dsc04068-hdr-1', 'Dining table under a roof window'],
      ['dsc03943-hdr', 'Downstairs bedroom with armchairs in the bay window'],
      ['dsc04107-hdr', 'Upstairs bedroom with a four-poster bed'],
      ['dsc04015-hdr', 'Bedroom with a rose-pink wall and grey panelling'],
      ['dsc04003-hdr', 'Bathroom with a wooden vanity, a glass screen and a bathtub'],
      ['dsc04125-hdr1', 'Chairs on the balcony, looking over the valley'],
      ['dji-0225', 'The hamlet on its terraces at sunrise, with mist in the valley'],
      ['dsc04191-hdr-1', 'The cottages at dusk, seen from the hillside above'],
    ],
  },
  {
    slug: 'homes-at-thano',
    name: 'Homes at Thano',
    place: 'Thano, Dehradun',
    tags: ['Thano, Dehradun', '2021', 'Built in six months'],
    line: 'A-frame homes in the forest outside Dehradun, built in six months.',
    summary: 'A-frame houses in the forest outside Dehradun: a steel frame, a steep roof and a wall of glass facing the valley.',
    facts: [
      ['Year', '2021'],
      ['Time to build', '6 months'],
      ['Frame', 'Steel A-frame'],
    ],
    hero: { name: 'dynr5955', alt: 'An A-frame house and a jeep on a hillside among the flowers', pos: '50% 50%', posNarrow: '62% 50%', side: 'left' },
    cover: { name: 'whatsapp-image-2021-08-15-at-11-59-45-am-1', pos: '50% 40%' },
    photos: [
      ['picture-1456-1', 'An A-frame house under a sky of star trails'],
      ['picture-152', 'An A-frame house on a hillside under the clouds'],
      ['whatsapp-image-2021-08-15-at-11-59-45-am-1', 'An A-frame house lit up at night'],
      ['picture-195', 'A desk under the sloping glass wall, with cloud in the valley'],
      ['picture-19', 'Bedroom under the glass wall, with the forest outside'],
      ['picture-15', 'A timber window ledge looking out to the trees'],
      ['picture-13-1', 'An A-frame house and a jeep on the hillside'],
      ['picture-123', 'The glass end of an A-frame under the stars'],
      ['img-2318', 'The steel frame of an A-frame going up'],
      ['img-2321', 'Builders on the steel frame'],
      ['picture-189', 'The steel frame against a blue sky'],
      ['picture-1525', 'Looking out over the valley from the ridge'],
    ],
  },
  {
    slug: 'the-acron',
    name: 'The Acron',
    place: 'Mangoli, Nainital',
    tags: ['Mangoli, Nainital', '24 rooms', 'Three acres'],
    line: 'A 24-room resort and café on three acres at Mangoli.',
    summary: 'A resort and café on three acres beside the Kaladhungi to Nainital road, with room left over for walks, tents, a children’s play area and open-air ovens.',
    facts: [
      ['Rooms', '24, with valley views from wide sit-out balconies'],
      ['Café', '2,500 sq ft'],
      ['Banquet hall', '3,000 sq ft'],
      ['Also', 'Heated pool, spa and open terraces'],
      ['Land', '3 acres'],
      ['Investment', '₹10.5 crore'],
    ],
    logo: 'acron-logo',
    hero: { name: 'picture-13', alt: 'The stone cottage and terrace at The Acron, lit up at night', pos: '50% 50%', posNarrow: '50% 50%' },
    cover: { name: 'picture-13', pos: '50% 50%' },
    photos: [
      ['picture-11-1', 'The heated pool at The Acron, lit up at night'],
      ['picture-8', 'A room with glass doors to a balcony'],
      ['picture-10', 'A room with timber beams and a balcony'],
    ],
  },
  {
    slug: 'cygnett-resort-mountain-breeze',
    name: 'Cygnett Resort Mountain Breeze',
    place: 'Jeolikote, Nainital',
    tags: ['Jeolikote, Nainital', '2017', 'Four years'],
    line: 'A 90,000 sq ft resort at Jeolikote, built over four years.',
    summary: 'A resort on the road up to Nainital, built over four years.',
    facts: [
      ['Started', '2017'],
      ['Duration', '4 years'],
      ['Built-up area', '90,000 sq ft'],
      ['Project value', '₹22 crore'],
    ],
    photos: [],
  },
]

export const projectBySlug = slug => projects.find(p => p.slug === slug)
