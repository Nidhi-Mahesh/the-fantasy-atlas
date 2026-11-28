import type { MapDef } from '../schema';

const map04: MapDef = {
  mapId: 'map_04',
  displayId: 'UNIDENTIFIED MAP No. 04',
  canonicalAnswer: 'The Witcher',
  acceptedAnswers: [
    'the witcher',
    'witcher',
    'the witcher universe',
    'the continent',
    'the witcher world',
    'the world of geralt',
    'witcher 3',
    'the witcher 3: wild hunt',
    'witcher 3 wild hunt',
    'geralt of rivia',
  ],
  playerDescription:
    'A war-torn continent of rival Northern Kingdoms, elder elven forests, swampy marshes, fortified river cities, and icy warrior archipelagos, stalked by monsters from the Conjunction of the Spheres.',
  imageUrl: '/maps/map_04.jpg',
  imageWidth: 736,
  imageHeight: 1042,
  titleBox: {
    x: 4,
    y: 92,
    width: 26,
    height: 6,
    unidentifiedTitle: 'UNIDENTIFIED MAP No. 04',
    unidentifiedSubtitle: 'Northern Realms',
    restoredTitle: 'THE CONTINENT',
  },
  locations: [
    {
      locationId: 'novigrad',
      playerTitle: 'The Port of Novigrad',
      canonicalLocation: 'Novigrad',
      position: { x: 44, y: 30 },
      clues: [
        {
          clueId: 'no_01',
          order: 1,
          difficulty: 'early',
          text: 'The largest, richest free metropolis on the continent, boasting teeming harbor docks, trade guilds, and stone walls.',
        },
        {
          clueId: 'no_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Fiercely policed by the fanatical Church of the Eternal Fire and Witch Hunters burning sorceresses at the stake in Hierarch Square.',
        },
        {
          clueId: 'no_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Geralt walked its cobblestones hunting for the shapeshifter Dudu, the poet Dandelion, and the ashen-haired Ciri.',
        },
      ],
    },
    {
      locationId: 'oxenfurt',
      playerTitle: 'The Scholar’s Isle',
      canonicalLocation: 'Oxenfurt',
      position: { x: 54, y: 32 },
      clues: [
        {
          clueId: 'ox_01',
          order: 1,
          difficulty: 'early',
          text: 'A vibrant island city connected by stone bridges, world-famous for its ancient university, libraries, and boisterous student taverns.',
        },
        {
          clueId: 'ox_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Academics debate alchemy, anatomy, and poetry, while Redanian secret service agents lurk in the shadows.',
        },
        {
          clueId: 'ox_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Where Master Julian Alfred Pankratz (Dandelion) studied the seven liberal arts and sang ballads to the tavern wenches.',
        },
      ],
    },
    {
      locationId: 'vizima',
      playerTitle: 'The Lake Citadel',
      canonicalLocation: 'Vizima',
      position: { x: 56, y: 37 },
      clues: [
        {
          clueId: 'vi_01',
          order: 1,
          difficulty: 'early',
          text: 'A grand royal capital situated along Lake Vizima, flying blue heraldic banners adorned with silver lilies.',
        },
        {
          clueId: 'vi_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Ravaged by Catriona plague, non-human pogroms, and contested by the Order of the Flaming Rose crusaders.',
        },
        {
          clueId: 'vi_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Site where the White Wolf earned his legendary three thousand orens by lifting the Striga curse from Princess Adda.',
        },
      ],
    },
    {
      locationId: 'cintra',
      playerTitle: 'The Lioness Bastion',
      canonicalLocation: 'Cintra',
      position: { x: 49, y: 46 },
      clues: [
        {
          clueId: 'ci_01',
          order: 1,
          difficulty: 'early',
          text: 'A proud coastal kingdom guarding the strategic mouth of the Yaruga River, famed for its chivalric knights.',
        },
        {
          clueId: 'ci_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Ruled with fierce resolve by Queen Calanthe, until an imperial southern armada sacked the citadel and burned it to ash.',
        },
        {
          clueId: 'ci_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Birthplace of Princess Cirilla Fiona Elen Riannon, bound by the Law of Surprise to a mutant witcher.',
        },
      ],
    },
    {
      locationId: 'skellige',
      playerTitle: 'The Tempest Isles',
      canonicalLocation: 'Skellige Islands',
      position: { x: 20, y: 38 },
      clues: [
        {
          clueId: 'sk_01',
          order: 1,
          difficulty: 'early',
          text: 'A craggy, sea-battered archipelago of deep fjords, misty pine peaks, and carved dragon-headed longships.',
        },
        {
          clueId: 'sk_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Proud warrior clans feast in timber mead halls, honoring the goddess Freya and choosing their high king at Gedyneith.',
        },
        {
          clueId: 'sk_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'Overlooked by the dizzying bridges of Kaer Trolde fortress, where Clan an Craite holds hospitality for the White Wolf.',
        },
      ],
    },
    {
      locationId: 'kaer_morhen',
      playerTitle: 'The Wolf’s Keep',
      canonicalLocation: 'Kaer Morhen',
      position: { x: 91, y: 15 },
      clues: [
        {
          clueId: 'km_01',
          order: 1,
          difficulty: 'early',
          text: 'A remote, crumbling mountain keep hidden within the wild valleys of the Blue Mountains, accessible only by a hidden trail.',
        },
        {
          clueId: 'km_02',
          order: 2,
          difficulty: 'intermediate',
          text: 'Once an active school where orphan apprentices underwent the deadly mutagenic Trial of the Grasses.',
        },
        {
          clueId: 'km_03',
          order: 3,
          difficulty: 'distinctive',
          text: 'The ancestral stronghold of the School of the Wolf, where old mentor Vesemir defended Ciri from the Wild Hunt.',
        },
      ],
    },
  ],
  journeys: [
    {
      journeyId: 'witcher_path',
      displayTitle: 'The Path of the Wolf',
      characterIdentityHidden: true,
      routeLocationIds: ['kaer_morhen', 'novigrad', 'oxenfurt', 'vizima', 'cintra', 'skellige'],
      stops: [
        { locationId: 'kaer_morhen', observation: 'Swords are honed and silver potions brewed before winter winds force departure.' },
        { locationId: 'novigrad', observation: 'Witch Hunter pyres light the night sky as contacts whisper of the elder blood.' },
        { locationId: 'oxenfurt', observation: 'Dandelion composes verses over tankards of ox-ale while evading city bailiffs.' },
        { locationId: 'vizima', observation: 'The royal palace echoes with Nilfgaardian boots after the conquest of Temeria.' },
        { locationId: 'cintra', observation: 'Ruins of the Lion Citadel recall the catastrophic slaughter of the First War.' },
        { locationId: 'skellige', observation: 'Longships cut through turbulent waves toward the sunburst crest of Hindarsfjall.' },
      ],
    },
  ],
};

export default map04;
