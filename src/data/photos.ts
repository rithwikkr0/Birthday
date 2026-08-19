export type PersonLabel = 'F' | 'W' | 'ELD' | 'TD1' | 'TD2'
export type PhotoCategory =
  | 'father'
  | 'family'
  | 'couple'
  | 'daughters'
  | 'festival'
  | 'travel'
  | 'celebration'
  | 'temple'
  | 'outing'
  | 'home'
  | 'childhood'
  | 'new-house'
  | 'uncategorized'

export type WebsiteSection =
  | 'hero'
  | 'family-members'
  | 'timeline'
  | 'gallery'
  | 'new-house'
  | 'messages'
  | 'final'

export interface PhotoMeta {
  id: string
  filename: string
  people: PersonLabel[]
  category: PhotoCategory
  year: number | null
  event: string | null
  captionKannada: string | null
  priority: 'high' | 'medium' | 'low'
  verified: boolean
  sections: WebsiteSection[]
  isDuplicate: boolean
  quality: 1 | 2 | 3 | 4 | 5
  notes: string
}

// IMPORTANT: people[] are EMPTY until user provides labels.
// DO NOT guess identities from faces.
// category and sections are assigned based on visual context only (setting, number of people, etc.)
export const PHOTOS: PhotoMeta[] = [
  {
    id: 'photo-001',
    filename: 'photo-001.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['hero', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: 'Strong hero candidate. Solo portrait at temple, evening. Kumkum on forehead. Checkered shirt.'
  },
  {
    id: 'photo-002',
    filename: 'photo-002.jpg',
    people: [],
    category: 'childhood',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Old physical print (rephotographed). 3 people, studio setting, 1990s–2000s era clothing. Youth/early life.'
  },
  {
    id: 'photo-003',
    filename: 'photo-003.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: 'Solo indoor portrait, white shirt, kitchen background. Clean and clear.'
  },
  {
    id: 'photo-004',
    filename: 'photo-004.jpg',
    people: [],
    category: 'travel',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Physical print (rephotographed). Person on horseback, outdoor setting. Adventure/travel memory.'
  },
  {
    id: 'photo-005',
    filename: 'photo-005.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: ['gallery'],
    isDuplicate: true,
    quality: 4,
    notes: 'DUPLICATE of photo-001 — same location, slightly wider frame. Use 001 over 005.'
  },
  {
    id: 'photo-006',
    filename: 'photo-006.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: '2 people, close candid/selfie, evening outdoor. One person in red. Warm moment.'
  },
  {
    id: 'photo-007',
    filename: 'photo-007.jpg',
    people: [],
    category: 'home',
    year: 2025,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 5,
    notes: 'Solo indoor portrait, sunglasses. EXIF: OPPO A77 ©Manjunath, 2025/10/20. Home living room. Best quality in series.'
  },
  {
    id: 'photo-008',
    filename: 'photo-008.jpg',
    people: [],
    category: 'home',
    year: 2025,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: ['gallery'],
    isDuplicate: true,
    quality: 4,
    notes: 'DUPLICATE of photo-007 — same day/outfit, different angle. Kitchen background.'
  },
  {
    id: 'photo-009',
    filename: 'photo-009.jpg',
    people: [],
    category: 'home',
    year: 2025,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: ['gallery'],
    isDuplicate: true,
    quality: 3,
    notes: 'DUPLICATE of photo-007 — same session, 3rd angle.'
  },
  {
    id: 'photo-010',
    filename: 'photo-010.jpg',
    people: [],
    category: 'festival',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['gallery', 'timeline'],
    isDuplicate: false,
    quality: 5,
    notes: 'Festival/celebration. 4 people in traditional attire (saree, lehenga). Marigold flower arch. Outdoor daytime. Beautiful composition.'
  },
  {
    id: 'photo-011',
    filename: 'photo-011.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 2,
    notes: 'Solo portrait with dog-face AR filter. Fun/playful. Eyes closed. Include in gallery only if confirmed.'
  },
  {
    id: 'photo-012',
    filename: 'photo-012.jpg',
    people: [],
    category: 'couple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '2 people indoor. Pink/floral curtain background. Warm couple portrait. Pink/maroon dress.'
  },
  {
    id: 'photo-013',
    filename: 'photo-013.jpg',
    people: [],
    category: 'family',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['hero', 'final', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: 'Group selfie — 5 people, pink/floral curtain background. Same photo as the one initially uploaded. Needs labels.'
  },
  {
    id: 'photo-014',
    filename: 'photo-014.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Temple visit. 4 people in front of large golden deity idol at night. Garden/plant wall behind.'
  },
  {
    id: 'photo-015',
    filename: 'photo-015.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 4,
    notes: 'Temple visit. 2 people (yellow saree + white shirt). Same temple garden as photo-014.'
  },
  {
    id: 'photo-016',
    filename: 'photo-016.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['timeline', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: 'Tonsure at temple — freshly shaved head, big joyful smile. Tonsure Hall-2 sign visible (likely Tirupati). Powerful spiritual memory.'
  },
  {
    id: 'photo-017',
    filename: 'photo-017.jpg',
    people: [],
    category: 'temple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Extended family temple outing. 8 people at same temple as 014/015.'
  },
  {
    id: 'photo-018',
    filename: 'photo-018.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['gallery'],
    isDuplicate: true,
    quality: 4,
    notes: 'Ice cream/milkshake outing. 3 people at table. Joyful memory. DUPLICATE SET with 019/022 — use 022 as primary.'
  },
  {
    id: 'photo-019',
    filename: 'photo-019.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: ['gallery'],
    isDuplicate: true,
    quality: 4,
    notes: 'DUPLICATE of photo-018 outing — slightly different moment. 022 is preferred.'
  },
  {
    id: 'photo-020',
    filename: 'photo-020.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Large indoor group selfie (6+ people). Colorful clothes. Mall/shopping setting. Tilted.'
  },
  {
    id: 'photo-021',
    filename: 'photo-021.jpg',
    people: [],
    category: 'couple',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '2 people indoor. Saree + polo shirt. Pink/floral curtain (new house). Standing portrait.'
  },
  {
    id: 'photo-022',
    filename: 'photo-022.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 5,
    notes: 'Best of ice cream outing set. 3 people, all smiling fully. Preferred over 018/019.'
  },
  {
    id: 'photo-023',
    filename: 'photo-023.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '2 people, close selfie, night, colorful mall/commercial background. Warm moment.'
  },
  {
    id: 'photo-024',
    filename: 'photo-024.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: 'Solo portrait, outdoor night, commercial street/garden lighting.'
  },
  {
    id: 'photo-025',
    filename: 'photo-025.jpg',
    people: [],
    category: 'uncategorized',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'low',
    verified: false,
    sections: [],
    isDuplicate: false,
    quality: 1,
    notes: 'DO NOT DISPLAY — blurry/accidental shot. Original preserved.'
  },
  {
    id: 'photo-026',
    filename: 'photo-026.jpg',
    people: [],
    category: 'home',
    year: 2024,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 5,
    notes: '2 people. Excellent portrait composition. EXIF: OPPO A77 ©Manjunath, 2024/11/01. Pink/floral curtain background.'
  },
  {
    id: 'photo-027',
    filename: 'photo-027.jpg',
    people: [],
    category: 'travel',
    year: 2024,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 5,
    notes: '2 people. Excellent natural outdoor selfie. EXIF: OPPO A77 ©Manjunath, 2024/11/24. Garden/greenery background.'
  },
  {
    id: 'photo-028',
    filename: 'photo-028.jpg',
    people: [],
    category: 'outing',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: '2 people, outdoor night selfie, green hedge/commercial area. Slightly tilted.'
  },
  {
    id: 'photo-029',
    filename: 'photo-029.jpg',
    people: [],
    category: 'family',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['hero', 'final', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '5 people, group selfie, indoor home. Earlier photo (different look than 013). Full family candidate.'
  },
  {
    id: 'photo-030',
    filename: 'photo-030.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 3,
    notes: '2 people, indoor selfie, one doing peace sign. Pink/floral curtain. Playful home moment.'
  },
  {
    id: 'photo-031',
    filename: 'photo-031.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'medium',
    verified: false,
    sections: ['gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '2 people, indoor selfie. Pink/floral curtain. Pleasant composition.'
  },
  {
    id: 'photo-032',
    filename: 'photo-032.jpg',
    people: [],
    category: 'home',
    year: null,
    event: null,
    captionKannada: null,
    priority: 'high',
    verified: false,
    sections: ['family-members', 'gallery'],
    isDuplicate: false,
    quality: 4,
    notes: '2 people, indoor portrait. Pink/floral curtain. Clean composed portrait. Good for individual member sections.'
  },
]

export function getPhotosBySection(section: WebsiteSection): PhotoMeta[] {
  return PHOTOS.filter(p => !p.isDuplicate && p.quality >= 3 && p.sections.includes(section))
}

export function getPhotosByPerson(personId: PersonLabel): PhotoMeta[] {
  return PHOTOS.filter(p => p.people.includes(personId))
}

export function getPhotosByCategory(category: PhotoCategory): PhotoMeta[] {
  return PHOTOS.filter(p => p.category === category && !p.isDuplicate && p.quality >= 3)
}

export function getGalleryPhotos(): PhotoMeta[] {
  return PHOTOS.filter(p => !p.isDuplicate && p.quality >= 3 && p.sections.includes('gallery'))
}
