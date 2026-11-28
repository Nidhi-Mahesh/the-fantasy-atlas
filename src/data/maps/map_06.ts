import type { MapDef } from '../schema';

const map06: MapDef = {
  mapId: 'map_06',
  displayId: 'UNIDENTIFIED MAP No. 06',
  canonicalAnswer: 'Elden Ring',
  acceptedAnswers: [
    'elden ring',
    'the lands between',
    'lands between',
    'elden ring universe',
    'the world of elden ring',
    'the lands between map',
    'elden lord',
    'er',
  ],
  playerDescription:
    'A shattered realm lying in the luminous shadow of a colossal golden tree. Its warring demigods, corrupted wastelands, drowned academies, and frozen titan peaks await a Tarnished warrior guided by lost Grace.',
  imageUrl: '/maps/map_06.jpg',
  imageWidth: 736,
  imageHeight: 744,
  titleBox: {
    x: 44,
    y: 44,
    width: 14,
    height: 5,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 06',
    unidentifiedSubtitle: 'The Shattered Realm',
    restoredTitle: 'THE LANDS BETWEEN',
  },
  extraMasks: [
    // Cover the watermark in the bottom-left corner
    { x: 3, y: 85, width: 12, height: 12, shape: 'circle' },
  ],
  locations: [
    {
      locationId: 'the_erdtree',
      playerTitle: 'The Great Golden Colossus',
      canonicalLocation: 'The Erdtree',
      position: { x: 48, y: 40 },
      clues: [
        {
          clueId: 'et_01',
          order: 1,
          difficulty: 'early',
          text: 'An enormous, incandescent golden tree rising thousands of feet into the sky, radiating luminous grace across the entire continent.',
        },
        {
          clueId: 'et_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Rooted at the heart of the royal capital Leyndell, its golden leaves shower blessings while its trunk is barred by thorny impenetrable brambles.',
        },
        {
          clueId: 'et_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'At its core hangs Queen Marika and Radagon within the Elden Throne room, site of the final battle to claim the title of Elden Lord.',
        },
      ],
    },
    {
      locationId: 'limgrave',
      playerTitle: 'The Verdant Lowlands',
      canonicalLocation: 'Limgrave',
      position: { x: 37, y: 75 },
      clues: [
        {
          clueId: 'lg_01',
          order: 1,
          difficulty: 'early',
          text: 'Rolling green pastures and craggy coastal cliffs dotted with ruined churches, wind-swept hills, and golden knights on horseback.',
        },
        {
          clueId: 'lg_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'The first territory reached by resurrected Tarnished emerging from the subterranean Fringefolk Hero’s Grave.',
        },
        {
          clueId: 'lg_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Guarded by the golden Tree Sentinel and leading north to Stormveil Castle, where Godrick the Grafted claims tarnished limbs.',
        },
      ],
    },
    {
      locationId: 'caelid',
      playerTitle: 'The Rot-Blighted Wastes',
      canonicalLocation: 'Caelid',
      position: { x: 58, y: 72 },
      clues: [
        {
          clueId: 'ca_01',
          order: 1,
          difficulty: 'early',
          text: 'A hellish, desolate wasteland beneath a blood-red sky, choked with toxic swamp mud and grotesque fungus blooms.',
        },
        {
          clueId: 'ca_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Ravaged by the catastrophic Scarlet Rot unleashed during an apocalyptic duel between two demigod siblings.',
        },
        {
          clueId: 'ca_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'At Redmane Castle, warriors gather for a festival to battle General Radahn, who conquered the stars atop his scrawny steed Leonard.',
        },
      ],
    },
    {
      locationId: 'liurnia',
      playerTitle: 'The Mist-Drowned Sunklands',
      canonicalLocation: 'Liurnia of the Lakes',
      position: { x: 18, y: 54 },
      clues: [
        {
          clueId: 'lu_01',
          order: 1,
          difficulty: 'early',
          text: 'A vast, fog-cloaked flooded valley filled with drowned ruins, singing sirens, and ancient aquatic walking mausoleums.',
        },
        {
          clueId: 'lu_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Domain of the royal Carian family, who draw lunar sorcery from glintstone stars and mirror shields.',
        },
        {
          clueId: 'lu_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The floating Academy of Raya Lucaria rises from the lake centre, where Rennala of the Full Moon cradles an amber egg.',
        },
      ],
    },
    {
      locationId: 'altus_plateau',
      playerTitle: 'The Amber High Plains',
      canonicalLocation: 'Altus Plateau',
      position: { x: 32, y: 30 },
      clues: [
        {
          clueId: 'ap_01',
          order: 1,
          difficulty: 'early',
          text: 'A majestic golden-hued plateau bathed in eternal autumn sunlight, accessed via the Grand Lift of Dectus or precipitous cliff tunnels.',
        },
        {
          clueId: 'ap_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Paved highways wind through yellow pastures past dancing village maidens and massive trebuchets guarding the capital ramparts.',
        },
        {
          clueId: 'ap_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Lies in the shadow of Mount Gelmir’s Volcano Manor, where Praetor Rykard feeds champions to the Great Serpent.',
        },
      ],
    },
    {
      locationId: 'mountaintops',
      playerTitle: 'The Glacial Giant Peaks',
      canonicalLocation: 'Mountaintops of the Giants',
      position: { x: 60, y: 21 },
      clues: [
        {
          clueId: 'mt_01',
          order: 1,
          difficulty: 'early',
          text: 'A freezing, blizzard-swept mountain range soaring high above the clouds, studded with ancient frozen titan skeletons.',
        },
        {
          clueId: 'mt_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'The historic realm of the Fire Giants, vanquished by Godfrey’s golden host to lock away the blasphemous flame.',
        },
        {
          clueId: 'mt_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Location of the colossal Forge of the Giants, where a Finger Maiden sacrifices herself in flame to burn the thorns of the Erdtree.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'tarnished_path',
      displayTitle: 'The Pilgrimage of Grace',
      characterIdentityHidden: true,
      routeLocationIds: ['limgrave', 'liurnia', 'altus_plateau', 'mountaintops', 'the_erdtree'],
      stops: [
        { locationId: 'limgrave', observation: 'A Finger Maiden bestows the spectral steed Torrent beside the church ruins.' },
        { locationId: 'liurnia', observation: 'Glintstone scholars cast piercing crystal shards beneath the Carian moon.' },
        { locationId: 'altus_plateau', observation: 'The Grand Lift rises into amber light as perfumers and tree sentinels sound alarms.' },
        { locationId: 'mountaintops', observation: 'The Fell Flame roars inside the colossal chalice, sending sparks across the sky.' },
        { locationId: 'the_erdtree', observation: 'Golden thorns crumble to ash as the shattered Elden Ring reveals its final arbiter.' },
      ],
    },
  ],
};

export default map06;
