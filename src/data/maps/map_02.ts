import type { MapDef } from '../schema';

const map02: MapDef = {
  mapId: 'map_02',
  displayId: 'UNIDENTIFIED MAP No. 02',
  canonicalAnswer: 'The Lord of the Rings',
  acceptedAnswers: [
    'the lord of the rings',
    'lotr',
    'lord of the rings',
    'middle-earth',
    'middle earth',
    'the hobbit',
    'the world of middle-earth',
    "tolkien's middle-earth",
    'the lord of the rings universe',
  ],
  playerDescription:
    'A western land of peaceful green shires, hidden elven sanctuaries, perilous dwarven halls, horse kingdoms, and a shadowy eastern realm forged in brimstone and volcanic flame.',
  imageUrl: '/maps/map_02.jpg',
  imageWidth: 736,
  imageHeight: 528,
  titleBox: {
    x: 5,
    y: 75,
    width: 13,
    height: 13,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 02',
    unidentifiedSubtitle: 'Western Lands',
    restoredTitle: 'MIDDLE-EARTH',
  },
  locations: [
    {
      locationId: 'the_shire',
      playerTitle: 'The Pastoral Shire',
      canonicalLocation: 'The Shire',
      position: { x: 27, y: 29 },
      clues: [
        {
          clueId: 'ts_01',
          order: 1,
          difficulty: 'early',
          text: 'A tranquil countryside of rolling hills, hedgerows, and fertile fields, where life moves at a leisurely, uninterrupted pace.',
        },
        {
          clueId: 'ts_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Its small folk dwell in round-doored smials dug into hillocks, enjoying pipe-weed, ale, and six square meals a day.',
        },
        {
          clueId: 'ts_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Bag End stands beneath the Hill in Hobbiton, from whence an heirloom golden Ring set out on a fateful journey.',
        },
      ],
    },
    {
      locationId: 'rivendell',
      playerTitle: 'The Hidden Haven',
      canonicalLocation: 'Rivendell',
      position: { x: 46, y: 26 },
      clues: [
        {
          clueId: 'rd_01',
          order: 1,
          difficulty: 'early',
          text: 'A hidden, tranquil sanctuary nestled in a deep river gorge beneath misty mountain slopes.',
        },
        {
          clueId: 'rd_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Governed by a half-elven master of healing and ancient lore, offering respite and wise counsel to weary travelers.',
        },
        {
          clueId: 'rd_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Imladris, the Last Homely House East of the Sea, where a Council of Nine Companions was formed to destroy the One Ring.',
        },
      ],
    },
    {
      locationId: 'moria',
      playerTitle: 'The Black Pit',
      canonicalLocation: 'Moria / Khazad-dûm',
      position: { x: 46, y: 37 },
      clues: [
        {
          clueId: 'mo_01',
          order: 1,
          difficulty: 'early',
          text: 'A colossal subterranean city hollowed out beneath the Misty Mountains, entered by speaking the Elvish word for friend.',
        },
        {
          clueId: 'mo_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Once the opulent mansion of the Longbeard dwarves, rich in veins of precious silver-steel known as mithril.',
        },
        {
          clueId: 'mo_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Across a narrow chasm bridge, a grey wizard broke his staff against a fiery Balrog of Morgoth, shouting: "You shall not pass!"',
        },
      ],
    },
    {
      locationId: 'rohan',
      playerTitle: 'The Golden Hall of Riders',
      canonicalLocation: 'Rohan / Edoras',
      position: { x: 52, y: 64 },
      clues: [
        {
          clueId: 'ro_01',
          order: 1,
          difficulty: 'early',
          text: 'Vast grasslands stretching between the mountains and the Great River, celebrated for legendary warhorses and cavalry.',
        },
        {
          clueId: 'ro_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'A thatched golden mead hall sits crowned upon a hill, where an aged monarch was freed from the whispers of Wormtongue.',
        },
        {
          clueId: 'ro_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The fortress of Helm’s Deep withstood an army of ten thousand Uruk-hai until the Horn of the Hammerhand sounded at sunrise.',
        },
      ],
    },
    {
      locationId: 'gondor',
      playerTitle: 'The Tiered White City',
      canonicalLocation: 'Minas Tirith',
      position: { x: 61, y: 73 },
      clues: [
        {
          clueId: 'go_01',
          order: 1,
          difficulty: 'early',
          text: 'A formidable fortress capital carved from white stone, rising in seven ascending concentric rings along Mount Mindolluin.',
        },
        {
          clueId: 'go_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Ruled in the absence of a rightful king by a Line of Stewards, guarding the dying White Tree in the Court of the Fountain.',
        },
        {
          clueId: 'go_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Besieged in the Battle of the Pelennor Fields before the arrival of the Rohirrim and the heir of Isildur bearing the restored sword Andúril.',
        },
      ],
    },
    {
      locationId: 'mordor',
      playerTitle: 'The Land of Shadow',
      canonicalLocation: 'Mordor / Mount Doom',
      position: { x: 81, y: 74 },
      clues: [
        {
          clueId: 'md_01',
          order: 1,
          difficulty: 'early',
          text: 'A desolate volcanic wasteland fortified on three sides by impenetrable mountain walls, reeking of sulfur and ash.',
        },
        {
          clueId: 'md_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Dominated by the dark tower of Barad-dûr, from whose iron pinnacle a Lidless Eye of fire watches across the continent.',
        },
        {
          clueId: 'md_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The Crack of Doom inside Orodruin, the sole furnace on Middle-earth capable of melting the Master Ring of Sauron.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'fellowship_quest',
      displayTitle: 'The Quest of the Ring',
      characterIdentityHidden: true,
      routeLocationIds: ['the_shire', 'rivendell', 'moria', 'rohan', 'gondor', 'mordor'],
      stops: [
        { locationId: 'the_shire', observation: 'Black riders stalk the quiet lanes as four halflings flee into the wilderness.' },
        { locationId: 'rivendell', observation: 'The Fellowship is forged by Elrond under the gaze of men, elves, and dwarves.' },
        { locationId: 'moria', observation: 'Drums in the deep herald the fall of the Grey Pilgrim into shadow.' },
        { locationId: 'rohan', observation: 'A dawn charge of mounted spearmen breaks the siege of the Hornburg.' },
        { locationId: 'gondor', observation: 'Signal beacons blaze across the peaks as the white gate shatters under Grond.' },
        { locationId: 'mordor', observation: 'Two exhausted hobbits crawl across the ash slopes toward the blazing mountain.' },
      ],
    },
  ],
};

export default map02;
