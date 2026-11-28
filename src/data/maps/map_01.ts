import type { MapDef } from '../schema';

const map01: MapDef = {
  mapId: 'map_01',
  displayId: 'UNIDENTIFIED MAP No. 01',
  canonicalAnswer: 'A Song of Ice and Fire',
  acceptedAnswers: [
    'game of thrones',
    'got',
    'g.o.t.',
    'westeros',
    'a song of ice and fire',
    'a song of fire and ice',
    'asoiaf',
    'the seven kingdoms',
    'the world of game of thrones',
    'the world of ice and fire',
  ],
  playerDescription:
    'A vast western continent divided by old borders, rival crowns, ancient fortresses, and a frozen frontier. Across a narrow sea lie distant merchant cities and remnants of ancient empires.',
  imageUrl: '/maps/map_01.jpg',
  imageWidth: 736,
  imageHeight: 870,
  titleBox: {
    x: 57,
    y: 21,
    width: 28,
    height: 14,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 01',
    unidentifiedSubtitle: 'The Known World',
    restoredTitle: 'WESTEROS & FREE CITIES',
  },
  locations: [
    {
      locationId: 'northern_stronghold',
      playerTitle: 'The Northern Stronghold',
      canonicalLocation: 'Winterfell',
      position: { x: 34, y: 36 },
      clues: [
        {
          clueId: 'ns_01',
          order: 1,
          difficulty: 'early',
          text: 'An ancient stronghold stands in the cold north, its stone walls shaped by generations of harsh winters.',
        },
        {
          clueId: 'ns_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its grounds contain the remains of an ancient faith, marked by a sacred grove of bone-white trees with carved weeping faces.',
        },
        {
          clueId: 'ns_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Beneath the castle lies a cavernous crypt where stone lords sit with iron swords across their laps, guarded by watchful direwolves.',
        },
      ],
    },
    {
      locationId: 'northern_barrier',
      playerTitle: 'The Great Northern Barrier',
      canonicalLocation: 'The Wall',
      position: { x: 37, y: 17 },
      clues: [
        {
          clueId: 'nb_01',
          order: 1,
          difficulty: 'early',
          text: 'A colossal structure stretches across the far north, separating settled realms from an uncharted wilderness.',
        },
        {
          clueId: 'nb_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'It is guarded by a black-cloaked brotherhood whose sworn members surrender inheritance and family names.',
        },
        {
          clueId: 'nb_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Seven hundred feet of solid ice raised with forgotten magic to keep out the blue-eyed terrors of the Long Night.',
        },
      ],
    },
    {
      locationId: 'mountain_refuge',
      playerTitle: 'The Falcon’s Eyrie',
      canonicalLocation: 'The Eyrie',
      position: { x: 47, y: 55 },
      clues: [
        {
          clueId: 'mr_01',
          order: 1,
          difficulty: 'early',
          text: 'A proud fortress perched impossibly high among jagged needle mountains, deemed impregnable to conventional assault.',
        },
        {
          clueId: 'mr_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Ascending requires treacherous goat tracks and winched wicker baskets over sheer cliffs.',
        },
        {
          clueId: 'mr_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Its high hall features a treacherous Moon Door, opening straight into empty mountain air through which the condemned plunge.',
        },
      ],
    },
    {
      locationId: 'twin_crossing',
      playerTitle: 'The Twin Towers',
      canonicalLocation: 'The Twins',
      position: { x: 34, y: 49 },
      clues: [
        {
          clueId: 'tc_01',
          order: 1,
          difficulty: 'early',
          text: 'A fortified river crossing guarded by two matching keeps connected by a stone bridge, controlling travel through the Riverlands.',
        },
        {
          clueId: 'tc_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Held by a petty, prolific lord notorious for demanding heavy tolls and exacting oaths from anyone seeking passage.',
        },
        {
          clueId: 'tc_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Site of the catastrophic Red Wedding, where sacred guest right was broken in a massacre orchestrated with The Rains of Castamere.',
        },
      ],
    },
    {
      locationId: 'capital_city',
      playerTitle: 'The Crown City',
      canonicalLocation: "King's Landing",
      position: { x: 44, y: 67 },
      clues: [
        {
          clueId: 'cc_01',
          order: 1,
          difficulty: 'early',
          text: 'A dense, sprawling coastal capital situated along a bay, founded at the arrival of conquerors from across the sea.',
        },
        {
          clueId: 'cc_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Dominated by the Red Keep on Aegon’s High Hill and the Great Sept of Baelor with its marble dome and crystal crown.',
        },
        {
          clueId: 'cc_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Home to the Iron Throne, forged from a thousand surrendered swords melted by dragon breath.',
        },
      ],
    },
    {
      locationId: 'dragon_island',
      playerTitle: 'The Volcanic Isle',
      canonicalLocation: 'Dragonstone',
      position: { x: 52, y: 63 },
      clues: [
        {
          clueId: 'di_01',
          order: 1,
          difficulty: 'early',
          text: 'A gloomy island redoubt set in the mouth of the bay, built from black stone and sulfurous volcanic rock.',
        },
        {
          clueId: 'di_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Carved with thousands of stone gargoyles shaped like winged beasts, resting on deep veins of dragonglass.',
        },
        {
          clueId: 'di_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The ancestral western outpost of the dragon-riding Valyrian dynasty who conquered the continent.',
        },
      ],
    },
    {
      locationId: 'southern_peninsula',
      playerTitle: 'The Sunlit Wastes',
      canonicalLocation: 'Dorne',
      position: { x: 42, y: 84 },
      clues: [
        {
          clueId: 'sp_01',
          order: 1,
          difficulty: 'early',
          text: 'An arid southern realm of red mountains, vast sand dunes, and isolated oases ruled by Princes rather than Kings.',
        },
        {
          clueId: 'sp_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its culture champions gender equality in succession and produces spicy wines, poisoned blades, and skilled spearmen.',
        },
        {
          clueId: 'sp_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The only kingdom that successfully defied dragons, bearing the sigil of a red sun pierced by a golden spear: Unbowed, Unbent, Unbroken.',
        },
      ],
    },
    {
      locationId: 'titan_city',
      playerTitle: 'The Canal City',
      canonicalLocation: 'Braavos',
      position: { x: 62, y: 46 },
      clues: [
        {
          clueId: 'tci_01',
          order: 1,
          difficulty: 'early',
          text: 'A foggy maritime city built across a hundred lagoon islands, founded in secret by escaped galley slaves.',
        },
        {
          clueId: 'tci_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its lagoon entrance is guarded by a colossal bronze Titan whose roar signals arriving merchant galleys.',
        },
        {
          clueId: 'tci_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Headquarters of the Iron Bank and the faceless assassins serving the Many-Faced God of the House of Black and White.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'kings_road',
      displayTitle: 'The Kingsroad Expedition',
      characterIdentityHidden: true,
      routeLocationIds: ['northern_barrier', 'northern_stronghold', 'twin_crossing', 'mountain_refuge', 'capital_city'],
      stops: [
        { locationId: 'northern_barrier', observation: 'The Lord Commander inspects the freezing ramparts alongside an outcast bastard recruit.' },
        { locationId: 'northern_stronghold', observation: 'A royal procession rides through the gatehouse to recruit an old friend to serve as Hand.' },
        { locationId: 'twin_crossing', observation: 'Tense negotiations over tolls and arranged marriages across the Green Fork.' },
        { locationId: 'mountain_refuge', observation: 'A cunning dwarf demands trial by combat to escape the dizzying Sky Cells.' },
        { locationId: 'capital_city', observation: 'Whispers echo in the Throne Room as betrayal shatters the realm into war.' },
      ],
    },
  ],
};

export default map01;
