// Mappings from our short vocabulary (vocab.ts) to the authoritative lists, per ADR SITE-0005
// (decisions/SITE-0005-faceted-vocabulary.md). One term in vocab.ts -> zero or more terms in each list.
//
// Sources, checked 2026-12-21:
//  - Core Capabilities and mission areas: National Preparedness Goal, 2nd ed. 2015 (32 capabilities).
//  - ESFs: National Response Framework, 4th ed. 2019. FEMA's NRF page (updated 2026-10-13) still
//    describes the 4th edition; no newer edition found. ESF 14 is superseded by the NDRF.
//  - Lifelines: FEMA Community Lifelines Toolkit 2.1 (2023), 8 lifelines.
//  - HIP IDs: UNDRR-ISC Hazard Information Profiles, 2025 edition. IDs below come from the
//    8 May 2025 draft review's old-to-new table. TODO: confirm each against the final 2025 release
//    before publishing /vocab.json (the final PDF was not fetchable on 2026-12-21).
//
// `satisfies Record<...>` makes the build fail when a term is added to vocab.ts without a mapping.
// An empty list means "no direct match" (a deliberate gap), not "not yet done".

import type { Topic, Hazard } from './vocab';

export const missionAreas = ['prevention', 'protection', 'mitigation', 'response', 'recovery'] as const;
export type MissionArea = (typeof missionAreas)[number];

export const coreCapabilities = [
  // Common to all five mission areas
  'Planning', 'Public Information and Warning', 'Operational Coordination',
  // Prevention and protection
  'Intelligence and Information Sharing', 'Interdiction and Disruption', 'Screening, Search, and Detection',
  // Prevention
  'Forensics and Attribution',
  // Protection
  'Access Control and Identity Verification', 'Cybersecurity', 'Physical Protective Measures',
  'Risk Management for Protection Programs and Activities', 'Supply Chain Integrity and Security',
  // Mitigation
  'Community Resilience', 'Long-term Vulnerability Reduction', 'Risk and Disaster Resilience Assessment',
  'Threats and Hazards Identification',
  // Response
  'Critical Transportation', 'Environmental Response/Health and Safety', 'Fatality Management Services',
  'Fire Management and Suppression', 'Logistics and Supply Chain Management', 'Mass Care Services',
  'Mass Search and Rescue Operations', 'On-scene Security, Protection, and Law Enforcement',
  'Operational Communications', 'Public Health, Healthcare, and Emergency Medical Services',
  'Situational Assessment',
  // Recovery (Infrastructure Systems is shared with response)
  'Infrastructure Systems', 'Economic Recovery', 'Health and Social Services', 'Housing',
  'Natural and Cultural Resources',
] as const;
export type CoreCapability = (typeof coreCapabilities)[number];

/** ESF numbers; ESF 14 is superseded by the National Disaster Recovery Framework, so it is not used. */
export const esfs = {
  1: 'Transportation',
  2: 'Communications',
  3: 'Public Works and Engineering',
  4: 'Firefighting',
  5: 'Information and Planning',
  6: 'Mass Care, Emergency Assistance, Temporary Housing, and Human Services',
  7: 'Logistics',
  8: 'Public Health and Medical Services',
  9: 'Search and Rescue',
  10: 'Oil and Hazardous Materials Response',
  11: 'Agriculture and Natural Resources',
  12: 'Energy',
  13: 'Public Safety and Security',
  15: 'External Affairs',
} as const;
export type Esf = keyof typeof esfs;

export const lifelines = [
  'Safety and Security', 'Food, Hydration, Shelter', 'Health and Medical', 'Energy', 'Communications',
  'Transportation', 'Hazardous Material', 'Water Systems',
] as const;
export type Lifeline = (typeof lifelines)[number];

export interface TopicMapping {
  coreCapabilities: readonly CoreCapability[];
  esfs: readonly Esf[];
  lifelines: readonly Lifeline[];
  /** Mission areas the topic mostly belongs to; an entry's mission areas default to the union over its topics. */
  missionAreas: readonly MissionArea[];
}

const all = missionAreas;

export const topicMappings = {
  'EOC operations': {
    coreCapabilities: ['Operational Coordination', 'Situational Assessment', 'Planning'],
    esfs: [5], lifelines: [], missionAreas: ['response'],
  },
  planning: {
    coreCapabilities: ['Planning'], esfs: [5], lifelines: [], missionAreas: all,
  },
  'alerts and warnings': {
    coreCapabilities: ['Public Information and Warning'], esfs: [2, 15],
    lifelines: ['Communications', 'Safety and Security'], missionAreas: all,
  },
  'public information': {
    coreCapabilities: ['Public Information and Warning'], esfs: [15], lifelines: [], missionAreas: all,
  },
  'communications and radio': {
    coreCapabilities: ['Operational Communications'], esfs: [2], lifelines: ['Communications'],
    missionAreas: ['response'],
  },
  'volunteers and VOAD': {
    coreCapabilities: ['Community Resilience', 'Mass Care Services'], esfs: [6],
    lifelines: ['Food, Hydration, Shelter'], missionAreas: ['response', 'recovery'],
  },
  'mass care and shelter': {
    coreCapabilities: ['Mass Care Services'], esfs: [6], lifelines: ['Food, Hydration, Shelter'],
    missionAreas: ['response'],
  },
  recovery: {
    // Recovery is organized by the NDRF's Recovery Support Functions, not ESFs.
    coreCapabilities: ['Economic Recovery', 'Health and Social Services', 'Housing', 'Infrastructure Systems',
      'Natural and Cultural Resources'],
    esfs: [], lifelines: [], missionAreas: ['recovery'],
  },
  mitigation: {
    coreCapabilities: ['Community Resilience', 'Long-term Vulnerability Reduction',
      'Risk and Disaster Resilience Assessment', 'Threats and Hazards Identification'],
    esfs: [], lifelines: [], missionAreas: ['mitigation'],
  },
  'data and technology': {
    coreCapabilities: ['Cybersecurity', 'Intelligence and Information Sharing', 'Situational Assessment'],
    esfs: [2, 5], lifelines: ['Communications'], missionAreas: ['protection', 'response'],
  },
  standards: { coreCapabilities: [], esfs: [], lifelines: [], missionAreas: [] },
  'training and exercises': { coreCapabilities: [], esfs: [], lifelines: [], missionAreas: [] },
  'GIS and common operating picture': {
    coreCapabilities: ['Situational Assessment', 'Operational Coordination'], esfs: [5], lifelines: [],
    missionAreas: ['response'],
  },
  'resource management': {
    coreCapabilities: ['Logistics and Supply Chain Management'], esfs: [7], lifelines: ['Transportation'],
    missionAreas: ['response'],
  },
  credentialing: {
    coreCapabilities: ['Operational Coordination', 'Logistics and Supply Chain Management'], esfs: [7],
    lifelines: [], missionAreas: ['response'],
  },
  grants: { coreCapabilities: [], esfs: [], lifelines: [], missionAreas: [] },
  international: { coreCapabilities: [], esfs: [], lifelines: [], missionAreas: [] },
  research: { coreCapabilities: [], esfs: [], lifelines: [], missionAreas: [] },
} as const satisfies Record<Topic, TopicMapping>;

/** HIP 2025 type codes: MH meteorological and hydrological, GH geological, EN environmental, CH chemical,
 *  BI biological, TL technological, SO societal, ET extraterrestrial. */
export const hipTypes = {
  MH: 'Meteorological and Hydrological',
  GH: 'Geological',
  EN: 'Environmental',
  CH: 'Chemical',
  BI: 'Biological',
  TL: 'Technological',
  SO: 'Societal',
  ET: 'Extraterrestrial',
} as const;
export type HipType = keyof typeof hipTypes;

export interface HazardMapping {
  type: HipType;
  /** Best-matching HIP identifiers (specific profile or chapeau/cluster). */
  hip: readonly string[];
  /** How close the match is: our hazard is the HIP profile, or only roughly covered by it. */
  match: 'exact' | 'close';
  note?: string;
}

export const hazardMappings = {
  earthquake: { type: 'GH', hip: ['GH0101'], match: 'exact' },
  tsunami: { type: 'MH', hip: ['MH0705'], match: 'exact' },
  flood: { type: 'MH', hip: ['MH0600'], match: 'exact', note: 'Chapeau; MH0601-MH0610 are the flood types.' },
  wildfire: { type: 'EN', hip: ['EN0205'], match: 'exact' },
  'winter storm': {
    type: 'MH', hip: ['MH0406', 'MH0403', 'MH0506'], match: 'close',
    note: 'Snow Storm, Blizzard, Freezing Rain.',
  },
  'extreme heat': { type: 'MH', hip: ['MH0501'], match: 'close', note: 'Heatwave.' },
  drought: { type: 'MH', hip: ['MH0401'], match: 'exact' },
  hurricane: { type: 'MH', hip: ['MH0309'], match: 'close', note: 'Tropical Cyclone (hurricane is the Atlantic/NE Pacific name).' },
  tornado: { type: 'MH', hip: ['MH0305'], match: 'exact' },
  landslide: { type: 'GH', hip: ['GH0300'], match: 'exact', note: 'Chapeau: Gravitational Mass Movement (Landslide).' },
  volcano: { type: 'GH', hip: ['GH0201', 'GH0202', 'GH0203', 'GH0204', 'GH0205'], match: 'close', note: 'GH02 cluster: lava flows, ash/tephra fall, pyroclastic density currents, lahars, volcanic gases.' },
  pandemic: { type: 'BI', hip: ['BI0244'], match: 'close', note: 'Pandemic Influenza (Human); other pandemic diseases sit in the BI infectious-disease profiles.' },
  'power outage': { type: 'TL', hip: ['TL0209'], match: 'exact', note: 'Power Outage / Blackout.' },
  cyber: { type: 'TL', hip: ['TL0101', 'TL0102', 'TL0103', 'TL0104', 'TL0105', 'TL0107'], match: 'close', note: 'Cyberhazards cluster (TL01).' },
  hazmat: { type: 'TL', hip: ['TL0301'], match: 'close', note: 'Leaks and Spills; chemical agents are in the CH type.' },
} as const satisfies Record<Hazard, HazardMapping>;

/** Union of mission areas over an entry's topics, in the standard order. */
export function missionAreasFor(topics: readonly Topic[]): MissionArea[] {
  const set = new Set<MissionArea>(topics.flatMap((t) => topicMappings[t].missionAreas));
  return missionAreas.filter((m) => set.has(m));
}
