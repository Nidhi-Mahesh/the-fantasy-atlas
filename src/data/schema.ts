/* ============================================================
   FANTASY ATLAS — DATA SCHEMA
   Central types for all map content
   ============================================================ */

export type DifficultyLevel = 'early' | 'intermediate' | 'distinctive';
export type CanonType = 'book' | 'game' | 'adaptation' | 'interpretive';
export type LocationState = 'notVisited' | 'discovered' | 'recorded';
export type MapState = 'unavailable' | 'available' | 'opened' | 'restored';

export interface ClueDef {
  clueId: string;
  order: number;
  difficulty: DifficultyLevel;
  text: string;
  canonType?: CanonType;
}

export interface JourneyStop {
  locationId: string;
  observation: string;
}

export interface JourneyDef {
  journeyId: string;
  displayTitle: string;
  characterIdentityHidden: boolean;
  routeLocationIds: string[];
  stops: JourneyStop[];
  isComposite?: boolean;
}

export interface LocationDef {
  locationId: string;
  playerTitle: string;
  canonicalLocation: string; // internal — never shown to player
  position: { x: number; y: number }; // Percentage coordinates 0–100
  clues: ClueDef[];
}

export interface RedactedTitleBox {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  unidentifiedTitle: string;
  unidentifiedSubtitle?: string;
  restoredTitle: string;
}

export interface MapDef {
  mapId: string;
  displayId: string;
  canonicalAnswer: string; // internal — never shown before restore
  acceptedAnswers: string[]; // lowercase normalised aliases
  playerDescription: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  titleBox?: RedactedTitleBox;
  extraMasks?: Array<{ x: number; y: number; width: number; height: number; shape?: 'rect' | 'circle' }>;
  locations: LocationDef[];
  journeys: JourneyDef[];
}
