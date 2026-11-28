import map01 from './maps/map_01';
import map02 from './maps/map_02';
import map03 from './maps/map_03';
import map04 from './maps/map_04';
import map05 from './maps/map_05';
import map06 from './maps/map_06';
import type { MapDef } from './schema';

export const ALL_MAPS: MapDef[] = [map01, map02, map03, map04, map05, map06];

export { map01, map02, map03, map04, map05, map06 };
export type { MapDef };
export * from './schema';
