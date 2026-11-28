import type { MapDef } from '../schema';

const map03: MapDef = {
  mapId: 'map_03',
  displayId: 'UNIDENTIFIED MAP No. 03',
  canonicalAnswer: 'The Hunger Games',
  acceptedAnswers: [
    'the hunger games',
    'hunger games',
    'panem',
    'the world of the hunger games',
    'the hunger games universe',
    'the panem map',
    'mockingjay',
    'the capitol',
  ],
  playerDescription:
    'A post-apocalyptic continent partitioned into numbered industrial districts, governed by a decadent central metropolis that commands submission through television broadcasts and annual death-matches.',
  imageUrl: '/maps/map_03.jpg',
  imageWidth: 360,
  imageHeight: 360,
  titleBox: {
    x: 58,
    y: 74,
    width: 38,
    height: 20,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 03',
    unidentifiedSubtitle: 'Territorial Sectors',
    restoredTitle: 'PANEM & DISTRICTS',
  },
  locations: [
    {
      locationId: 'the_capitol',
      playerTitle: 'The Gilded Capitol',
      canonicalLocation: 'The Capitol',
      position: { x: 31, y: 37 },
      clues: [
        {
          clueId: 'tc_01',
          order: 1,
          difficulty: 'early',
          text: 'A gleaming metropolis situated in a sheltered mountain valley, filled with avant-garde architecture, high technology, and extravagant wealth.',
        },
        {
          clueId: 'tc_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its citizens modify their skin with vibrant dyes and feathers, completely detached from the labor that sustains them.',
        },
        {
          clueId: 'tc_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'President Snow rules with genetically engineered mutts and televised death games where twenty-four tributes fight to the death.',
        },
      ],
    },
    {
      locationId: 'district_12',
      playerTitle: 'The Coal Seam',
      canonicalLocation: 'District 12',
      position: { x: 87, y: 26 },
      clues: [
        {
          clueId: 'd12_01',
          order: 1,
          difficulty: 'early',
          text: 'An impoverished, coal-dusted Appalachian settlement surrounded by high chain-link fences topped with barbed wire.',
        },
        {
          clueId: 'd12_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Miners risk subterranean explosions every day, while desperate locals trade contraband venison at the black-market Hob.',
        },
        {
          clueId: 'd12_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The birthplace of Katniss Everdeen and Peeta Mellark, who turned two handfuls of nightlock berries into an act of rebellion.',
        },
      ],
    },
    {
      locationId: 'district_11',
      playerTitle: 'The Boundless Orchards',
      canonicalLocation: 'District 11',
      position: { x: 54, y: 63 },
      clues: [
        {
          clueId: 'd11_01',
          order: 1,
          difficulty: 'early',
          text: 'Endless tracts of orchards, cotton fields, and wheat plains overseen by armed Peacekeepers stationed atop high watchtowers.',
        },
        {
          clueId: 'd11_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Despite harvesting food for the entire nation, its agrarian laborers live in abject poverty and are whipped for tasting crops.',
        },
        {
          clueId: 'd11_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Home district of little Rue, whose burial in white flowers provoked riots and a famous three-finger silent salute.',
        },
      ],
    },
    {
      locationId: 'district_04',
      playerTitle: 'The Maritime Shore',
      canonicalLocation: 'District 4',
      position: { x: 4, y: 35 },
      clues: [
        {
          clueId: 'd04_01',
          order: 1,
          difficulty: 'early',
          text: 'A picturesque coastal territory dedicated to open-sea commercial fishing, canneries, and boatbuilding.',
        },
        {
          clueId: 'd04_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its tributes are favored "Careers", trained from childhood in swimming, net weaving, and using barbs and tridents.',
        },
        {
          clueId: 'd04_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Home to the youngest Victor in history, Finnick Odair, who knew the darkest secrets of the Capitol aristocracy.',
        },
      ],
    },
    {
      locationId: 'district_13',
      playerTitle: 'The Deep Bunkers',
      canonicalLocation: 'District 13',
      position: { x: 68, y: 19 },
      clues: [
        {
          clueId: 'd13_01',
          order: 1,
          difficulty: 'early',
          text: 'Officially declared a smoking nuclear ruin decades ago, shown on state broadcasts only through recycled footage of smoldering rubble.',
        },
        {
          clueId: 'd13_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'A Spartan, subterranean society built beneath former graphite facilities, disciplined by strict hourly schedules and uniform grey jumpsuits.',
        },
        {
          clueId: 'd13_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Governed by President Coin, it served as the hidden military arsenal that launched the full-scale Mockingjay revolution.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'victor_tour',
      displayTitle: 'The Victor’s Route',
      characterIdentityHidden: true,
      routeLocationIds: ['district_12', 'district_11', 'the_capitol', 'district_04', 'district_13'],
      stops: [
        { locationId: 'district_12', observation: 'The train departs the soot-choked station as crowds raise three fingers in quiet defiance.' },
        { locationId: 'district_11', observation: 'Armed Peacekeepers fire tear gas into the square after Rue’s melody echoes in the air.' },
        { locationId: 'the_capitol', observation: 'President Snow toasts the victors with champagne, a scent of blood and genetically engineered roses lingering.' },
        { locationId: 'district_04', observation: 'Coastal sirens sound as rebel trawlers disrupt naval shipments to the mainland.' },
        { locationId: 'district_13', observation: 'Underground broadcast transmitters hijack state television with the rallying cry: "Fire is catching!"' },
      ],
    },
  ],
};

export default map03;
