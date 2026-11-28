import type { MapDef } from '../schema';

const map05: MapDef = {
  mapId: 'map_05',
  displayId: 'UNIDENTIFIED MAP No. 05',
  canonicalAnswer: 'Harry Potter',
  acceptedAnswers: [
    'harry potter',
    'the harry potter series',
    'wizarding world',
    'the wizarding world of harry potter',
    'hogwarts',
    'the world of harry potter',
    'hp',
    'harry potter universe',
    'hogwarts school',
    'hogwarts and environs',
  ],
  playerDescription:
    'An unplottable Scottish Highland landscape concealed by ancient enchantments, housing a venerable castle school of witchcraft, a perilous creature-filled forest, an enchanted loch, and an all-wizarding village.',
  imageUrl: '/maps/map_05.jpg',
  imageWidth: 600,
  imageHeight: 600,
  titleBox: {
    x: 38,
    y: 21,
    width: 24,
    height: 7,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 05',
    unidentifiedSubtitle: 'Highland Sanctuary',
    restoredTitle: 'HOGWARTS & ENVIRONS',
  },
  locations: [
    {
      locationId: 'hogwarts_castle',
      playerTitle: 'The Grand Castle',
      canonicalLocation: 'Hogwarts Castle',
      position: { x: 46, y: 41 },
      clues: [
        {
          clueId: 'hc_01',
          order: 1,
          difficulty: 'early',
          text: 'A sprawling stone castle perched upon high cliffs above a dark lake, enchanted to appear as moldering ruins to ordinary muggles.',
        },
        {
          clueId: 'hc_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Within are moving staircases, a Great Hall lit by floating candles, four historic student houses, and a hidden Chamber of Secrets.',
        },
        {
          clueId: 'hc_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Founded by Gryffindor, Hufflepuff, Ravenclaw, and Slytherin, where Harry Potter learned magic under Albus Dumbledore.',
        },
      ],
    },
    {
      locationId: 'forbidden_forest',
      playerTitle: 'The Shadowed Woods',
      canonicalLocation: 'Forbidden Forest',
      position: { x: 26, y: 31 },
      clues: [
        {
          clueId: 'ff_01',
          order: 1,
          difficulty: 'early',
          text: 'An ancient, overgrown woodland bordering the school grounds, strictly forbidden to students without adult escort.',
        },
        {
          clueId: 'ff_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Home to herds of proud stargazing centaurs, silver-blooded unicorns, thespians of shadows, and colonies of Acromantula spiders.',
        },
        {
          clueId: 'ff_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Where Voldemort struck Harry Potter with the Killing Curse, only for the boy to awaken and triumph over death.',
        },
      ],
    },
    {
      locationId: 'quidditch_pitch',
      playerTitle: 'The Aerial Stadium',
      canonicalLocation: 'Quidditch Pitch',
      position: { x: 72, y: 33 },
      clues: [
        {
          clueId: 'qp_01',
          order: 1,
          difficulty: 'early',
          text: 'An expansive oval turf arena enclosed by tall spectator towers draped in scarlet, emerald, blue, and gold house banners.',
        },
        {
          clueId: 'qp_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Three fifty-foot golden goal hoops stand at either end, guarded while flying players pass crimson Quaffles and dodge iron Bludgers.',
        },
        {
          clueId: 'qp_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Where Seekers on Nimbus and Firebolt broomsticks race through the clouds to grasp the elusive winged Golden Snitch.',
        },
      ],
    },
    {
      locationId: 'great_lake',
      playerTitle: 'The Black Lake',
      canonicalLocation: 'The Great Lake',
      position: { x: 48, y: 65 },
      clues: [
        {
          clueId: 'gl_01',
          order: 1,
          difficulty: 'early',
          text: 'A vast, cold body of water south of the castle, across which first-year students are ferried by a fleet of lantern-lit wooden boats.',
        },
        {
          clueId: 'gl_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its murky depths house colonies of fierce Selkie merpeople, aggressive Grindylows, and an enormous peaceful Giant Squid.',
        },
        {
          clueId: 'gl_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Arena for the Second Task of the Triwizard Tournament, where champions swallowed Gillyweed to dive beneath the surface.',
        },
      ],
    },
    {
      locationId: 'hogsmeade_village',
      playerTitle: 'The Thatch-Roofed Hamlet',
      canonicalLocation: 'Hogsmeade',
      position: { x: 16, y: 69 },
      clues: [
        {
          clueId: 'hm_01',
          order: 1,
          difficulty: 'early',
          text: 'A snowy, picturesque village of thatched stone cottages and shopfronts, the only entirely non-muggle settlement in Britain.',
        },
        {
          clueId: 'hm_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Beloved for honey-sweet confections from Honeydukes, butterbeer at the Three Broomsticks, and joke gadgets from Zonko’s.',
        },
        {
          clueId: 'hm_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Overlooked by the boarded-up Shrieking Shack, connected to the castle through secret passages mapped by the Marauders.',
        },
      ],
    },
    {
      locationId: 'hagrid_cabin',
      playerTitle: 'The Gamekeeper’s Cottage',
      canonicalLocation: "Hagrid's Hut",
      position: { x: 83, y: 69 },
      clues: [
        {
          clueId: 'hh_01',
          order: 1,
          difficulty: 'early',
          text: 'A quaint circular timber and stone cabin standing solitary on the castle lawn right at the verge of the dark forest.',
        },
        {
          clueId: 'hh_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'A roaring hearth boils rock cakes, a giant crossbow leans against the wall, and giant pumpkins swell in the outdoor garden.',
        },
        {
          clueId: 'hh_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The cozy home of the half-giant Rubeus Hagrid, where a baby dragon hatched and the hippogriff Buckbeak found sanctuary.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'express_arrival',
      displayTitle: 'The Term-Time Route',
      characterIdentityHidden: true,
      routeLocationIds: ['hogsmeade_village', 'great_lake', 'hagrid_cabin', 'quidditch_pitch', 'forbidden_forest', 'hogwarts_castle'],
      stops: [
        { locationId: 'hogsmeade_village', observation: 'The scarlet steam engine pulls into the snow-dusted platform as the whistle blows.' },
        { locationId: 'great_lake', observation: 'Lantern-lit skiffs drift across glassy water, revealing the starry silhouette of the castle.' },
        { locationId: 'hagrid_cabin', observation: 'A booming voice shouts "Firs’ years! Firs’ years over here!" into the crisp night.' },
        { locationId: 'quidditch_pitch', observation: 'The stands sit silent waiting for the first house match under the autumn moon.' },
        { locationId: 'forbidden_forest', observation: 'Ancient trees rustle as centaur hoofbeats retreat into the twilight shadows.' },
        { locationId: 'hogwarts_castle', observation: 'Double oak doors swing open into the Great Hall as the Sorting Hat begins its song.' },
      ],
    },
  ],
};

export default map05;
