export type PersonLabel = 'F' | 'W' | 'ELD' | 'TD1' | 'TD2'

export type PhotoSectionGroup = 'solo' | 'family' | 'temples' | 'trips'

export interface PhotoMeta {
  id: string
  filename: string
  titleKannada: string
  group: PhotoSectionGroup
  year: number | null
  quality: number
  notes: string
}

// All 38 photos organized into 4 ordered groups:
// 1. Solo (10 photos)
// 2. Family (17 photos)
// 3. Temples (4 photos)
// 4. Trips / Outings (7 photos)
export const ALL_PHOTOS: PhotoMeta[] = [
  // ==========================================
  // GROUP 1: SOLO / FATHER (10 photos)
  // ==========================================
  {
    id: 'photo-001',
    filename: 'photo-001.jpg',
    titleKannada: 'ದೇವಸ್ಥಾನದಲ್ಲಿ ಸುಂದರ ನಗು',
    group: 'solo',
    year: null,
    quality: 5,
    notes: 'ದೇವಸ್ಥಾನದ ಆವರಣದಲ್ಲಿ ಸಂಜೆಯ ಸುಂದರ ಕ್ಷಣ.',
  },
  {
    id: 'photo-003',
    filename: 'photo-003.jpg',
    titleKannada: 'ಮನೆಯಲ್ಲಿ ಪ್ರಶಾಂತ ಕ್ಷಣ',
    group: 'solo',
    year: null,
    quality: 4,
    notes: 'ಮನೆಯ ವಾತಾವರಣದಲ್ಲಿ ಅಪ್ಪನ ಶಾಂತ ಮುಖಭಾವ.',
  },
  {
    id: 'photo-004',
    filename: 'photo-004.jpg',
    titleKannada: 'ಕುದುರೆ ಸವಾರಿ ಸಾಹಸ',
    group: 'solo',
    year: null,
    quality: 4,
    notes: 'ಹಳೆಯ ದಿನಗಳ ಕುದುರೆ ಸವಾರಿಯ ಸಾಹಸಮಯ ನೆನಪು.',
  },
  {
    id: 'photo-005',
    filename: 'photo-005.jpg',
    titleKannada: 'ದೇವಸ್ಥಾನದ ಹರ್ಷದ ಕ್ಷಣ',
    group: 'solo',
    year: null,
    quality: 4,
    notes: 'ದೇವಸ್ಥಾನ ದರ್ಶನದ ಸುಂದರ ನೆನಪಿನ ಚಿತ್ರ.',
  },
  {
    id: 'photo-007',
    filename: 'photo-007.jpg',
    titleKannada: 'ಸ್ಟೈಲಿಶ್ ಅಪ್ಪ',
    group: 'solo',
    year: 2025,
    quality: 5,
    notes: 'ಕೂಲಿಂಗ್ ಗ್ಲಾಸ್ ಧರಿಸಿ ನಗುಮುಖದ ಸ್ಟೈಲಿಶ್ ಪೋಸ್.',
  },
  {
    id: 'photo-008',
    filename: 'photo-008.jpg',
    titleKannada: 'ಸ್ಟೈಲ್ ಮತ್ತು ಗಾಂಭೀರ್ಯ',
    group: 'solo',
    year: 2025,
    quality: 4,
    notes: 'ಅಪ್ಪನ ಗಾಂಭೀರ್ಯ ಮತ್ತು ಸರಳತೆಯ ಪ್ರತಿಬಿಂಬ.',
  },
  {
    id: 'photo-009',
    filename: 'photo-009.jpg',
    titleKannada: 'ಚಿಂತನಶೀಲ ಕ್ಷಣ',
    group: 'solo',
    year: 2025,
    quality: 4,
    notes: 'ದೂರದೃಷ್ಟಿಯ ನೋಟ, ಪ್ರೀತಿಯ ಅಪ್ಪ.',
  },
  {
    id: 'photo-011',
    filename: 'photo-011.jpg',
    titleKannada: 'ತಮಾಷೆಯ ಮುದ್ದಾದ ನೆನಪು',
    group: 'solo',
    year: null,
    quality: 3,
    notes: 'ಮಕ್ಕಳೊಂದಿಗೆ ಆಡಿದ ತಮಾಷೆಯ ಕ್ಷಣ.',
  },
  {
    id: 'photo-016',
    filename: 'photo-016.jpg',
    titleKannada: 'ತಿರುಪತಿ ಮುಡಿ ಸಮರ್ಪಣೆ',
    group: 'solo',
    year: null,
    quality: 5,
    notes: 'ತಿರುಪತಿ ತಿಮ್ಮಪ್ಪನ ಸನ್ನಿಧಿಯಲ್ಲಿ ಮುಡಿ ಸಮರ್ಪಿಸಿದ ಪವಿತ್ರ ಕ್ಷಣ.',
  },
  {
    id: 'photo-024',
    filename: 'photo-024.jpg',
    titleKannada: 'ರಾತ್ರಿಯ ಬೆಳಕಿನಲ್ಲಿ',
    group: 'solo',
    year: null,
    quality: 4,
    notes: 'ಹಬ್ಬದ ಬೆಳಕಿನಲ್ಲಿ ಅಪ್ಪನ ಸುಂದರ ನಗು.',
  },

  // ==========================================
  // GROUP 2: FAMILY (17 photos)
  // ==========================================
  {
    id: 'photo-038',
    filename: 'photo-038.jpg',
    titleKannada: 'ದಂಪತಿ ಸಾಂಪ್ರದಾಯಿಕ ಭಾವಚಿತ್ರ',
    group: 'family',
    year: 2026,
    quality: 5,
    notes: 'ಮಂಜುನಾಥ್ ಮತ್ತು ಶೋಭಾರಾಣಿ ಅವರ ಸುಂದರ ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆಯ ಅಪರೂಪದ ದಂಪತಿ ಚಿತ್ರ.',
  },
  {
    id: 'photo-033',
    filename: 'photo-033.jpg',
    titleKannada: 'ಅಪ್ಪ ಮತ್ತು ಹೆಣ್ಣುಮಕ್ಕಳು',
    group: 'family',
    year: 2025,
    quality: 5,
    notes: 'ಮನೆಯ ಸಂಭ್ರಮದಲ್ಲಿ ಅಪ್ಪ ಮತ್ತು ಮುದ್ದಿನ ಹೆಣ್ಣುಮಕ್ಕಳು (ಅಕ್ಟೋಬರ್ 2025).',
  },
  {
    id: 'photo-037',
    filename: 'photo-037.jpg',
    titleKannada: 'ಹಬ್ಬದ ದಿನ ಹೆಣ್ಣುಮಕ್ಕಳ ಜೊತೆ',
    group: 'family',
    year: 2026,
    quality: 5,
    notes: 'ಸಾಂಪ್ರದಾಯಿಕ ಲಂಗ-ದಾವಣಿ ಉಡುಗೆಯಲ್ಲಿ ಹೆಣ್ಣುಮಕ್ಕಳೊಂದಿಗೆ ಅಪ್ಪನ ಹಬ್ಬದ ಕ್ಷಣ (ಜನವರಿ 2026).',
  },
  {
    id: 'photo-036',
    filename: 'photo-036.jpg',
    titleKannada: 'ಸಾಂಪ್ರದಾಯಿಕ ಸಂಭ್ರಮದ ಕ್ಷಣ',
    group: 'family',
    year: 2026,
    quality: 5,
    notes: 'ಮನೆಯ ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಸಾಂಪ್ರದಾಯಿಕ ಸಂಭ್ರಮ (ಜನವರಿ 2026).',
  },
  {
    id: 'photo-034',
    filename: 'photo-034.jpg',
    titleKannada: 'ಕುಟುಂಬದ ಹಿರಿಯರೊಂದಿಗೆ ಸಂಭ್ರಮ',
    group: 'family',
    year: 2026,
    quality: 5,
    notes: 'ಹಿರಿಯರು, ಮಕ್ಕಳು ಎಲ್ಲರೂ ಒಟ್ಟಾಗಿ ಕಳೆದ ಪ್ರೀತಿಯ ಕ್ಷಣ.',
  },
  {
    id: 'photo-035',
    filename: 'photo-035.jpg',
    titleKannada: 'ಹಿರಿಯರ ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದ',
    group: 'family',
    year: 2026,
    quality: 4,
    notes: 'ಮನೆಯ ಹಿರಿಯರ ವಾತ್ಸಲ್ಯ ಮತ್ತು ಮಕ್ಕಳ ಮುದ್ದು ಕ್ಷಣ.',
  },
  {
    id: 'photo-002',
    filename: 'photo-002.jpg',
    titleKannada: 'ಆರಂಭದ ದಿನಗಳ ನೆನಪು',
    group: 'family',
    year: null,
    quality: 4,
    notes: 'ಯೌವನದ ದಿನಗಳ ಅಪರೂಪದ ಸ್ಟುಡಿಯೋ ನೆನಪು.',
  },
  {
    id: 'photo-006',
    filename: 'photo-006.jpg',
    titleKannada: 'ಅಪ್ಪ ಮತ್ತು ಮಗಳ ಅಕ್ಕರೆ',
    group: 'family',
    year: null,
    quality: 4,
    notes: 'ಸಂಜೆಯ ವೇಳೆಯಲ್ಲಿ ಅಪ್ಪ ಮತ್ತು ಮಗಳ ಪ್ರೀತಿಯ ಸೆಲ್ಫಿ.',
  },
  {
    id: 'photo-012',
    filename: 'photo-012.jpg',
    titleKannada: 'ಅಪ್ಪ-ಅಮ್ಮನ ಪ್ರೀತಿಯ ಬಂಧ',
    group: 'family',
    year: null,
    quality: 5,
    notes: 'ಮಂಜುನಾಥ್ ಮತ್ತು ಶೋಭಾರಾಣಿ ಅವರ 21 ವರ್ಷಗಳ ಸುಂದರ ದಾಂಪತ್ಯ.',
  },
  {
    id: 'photo-013',
    filename: 'photo-013.jpg',
    titleKannada: 'ಸಂಪೂರ್ಣ ಕುಟುಂಬದ ಸೆಲ್ಫಿ',
    group: 'family',
    year: null,
    quality: 5,
    notes: 'ಅಪ್ಪ, ಅಮ್ಮ ಮತ್ತು ಮೂವರು ಹೆಣ್ಣುಮಕ್ಕಳು ಜೊತೆಯಾಗಿರುವ ಅಪರೂಪದ ಚಿತ್ರ.',
  },
  {
    id: 'photo-021',
    filename: 'photo-021.jpg',
    titleKannada: 'ಆತ್ಮೀಯ ಸಂಗಾತಿಗಳು',
    group: 'family',
    year: null,
    quality: 5,
    notes: 'ಸದಾ ಜೊತೆಯಾಗಿ ನಿಲ್ಲುವ ಅಪ್ಪ-ಅಮ್ಮನ ಆದರ್ಶ ಜೋಡಿ.',
  },
  {
    id: 'photo-026',
    filename: 'photo-026.jpg',
    titleKannada: 'ಪ್ರೀತಿಯ ಮಗಳೊಂದಿಗೆ ಅಪ್ಪ',
    group: 'family',
    year: 2024,
    quality: 5,
    notes: 'ಮಗಳ ಜೊತೆಗಿನ ಪ್ರೀತಿ ತುಂಬಿದ ಕ್ಷಣ (ನವೆಂಬರ್ 2024).',
  },
  {
    id: 'photo-027',
    filename: 'photo-027.jpg',
    titleKannada: 'ಉದ್ಯಾನವನದ ನೆನಪು',
    group: 'family',
    year: 2024,
    quality: 5,
    notes: 'ಹಸಿರಿನ ನಡುವೆ ಅಪ್ಪ ಮತ್ತು ಮಗಳ ಮುದ್ದಾದ ಸೆಲ್ಫಿ.',
  },
  {
    id: 'photo-029',
    filename: 'photo-029.jpg',
    titleKannada: 'ಮನೆಯಲ್ಲಿ ಸಂಭ್ರಮದ ನಗು',
    group: 'family',
    year: null,
    quality: 5,
    notes: 'ಕುಟುಂಬದ ಎಲ್ಲರೂ ಒಟ್ಟಾಗಿ ನಗುತ್ತಿರುವ ಕ್ಷಣ.',
  },
  {
    id: 'photo-030',
    filename: 'photo-030.jpg',
    titleKannada: 'ಸಂತೋಷದ ವಿಜಯದ ನಗು',
    group: 'family',
    year: null,
    quality: 4,
    notes: 'ಮಕ್ಕಳೊಂದಿಗೆ ತಮಾಷೆಯ ನಗುವಿನ ಸೆಲ್ಫಿ.',
  },
  {
    id: 'photo-031',
    filename: 'photo-031.jpg',
    titleKannada: 'ಅಪ್ಪನ ರಕ್ಷಣೆಯ ನೆರಳು',
    group: 'family',
    year: null,
    quality: 4,
    notes: 'ಮಕ್ಕಳ ಜೀವನದ ದೊಡ್ಡ ಶಕ್ತಿ ನಮ್ಮ ಅಪ್ಪ.',
  },
  {
    id: 'photo-032',
    filename: 'photo-032.jpg',
    titleKannada: 'ಅಪ್ಪನ ಮುದ್ದಿನ ಮಗಳು',
    group: 'family',
    year: null,
    quality: 5,
    notes: 'ಅಪ್ಪ-ಮಗಳ ಬಾಂಧವ್ಯದ ಸುಂದರ ಭಾವಚಿತ್ರ.',
  },

  // ==========================================
  // GROUP 3: TEMPLES (4 photos)
  // ==========================================
  {
    id: 'photo-010',
    filename: 'photo-010.jpg',
    titleKannada: 'ಹಬ್ಬದ ದಿನ ಹೂವಿನ ಅಲಂಕಾರ',
    group: 'temples',
    year: null,
    quality: 5,
    notes: 'ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಗೆಯಲ್ಲಿ ಕುಟುಂಬದ ಹಬ್ಬದ ಆಚರಣೆ.',
  },
  {
    id: 'photo-014',
    filename: 'photo-014.jpg',
    titleKannada: 'ದೇವರ ಸನ್ನಿಧಿಯಲ್ಲಿ',
    group: 'temples',
    year: null,
    quality: 4,
    notes: 'ದೇವಸ್ಥಾನದ ಬಂಗಾರದ ವಿಗ್ರಹದ ಮುಂದೆ ಭಕ್ತಿಯ ದರ್ಶನ.',
  },
  {
    id: 'photo-015',
    filename: 'photo-015.jpg',
    titleKannada: 'ದೇವಸ್ಥಾನದಲ್ಲಿ ದಂಪತಿ ದರ್ಶನ',
    group: 'temples',
    year: null,
    quality: 4,
    notes: 'ದೇವಸ್ಥಾನದ ಉದ್ಯಾನದಲ್ಲಿ ಅಪ್ಪ-ಅಮ್ಮನ ದರ್ಶನದ ನೆನಪು.',
  },
  {
    id: 'photo-017',
    filename: 'photo-017.jpg',
    titleKannada: 'ದೊಡ್ಡ ಕುಟುಂಬದ ದರ್ಶನ',
    group: 'temples',
    year: null,
    quality: 4,
    notes: 'ಸಕಲ ಬಂಧುಗಳೊಂದಿಗೆ ದೇವಸ್ಥಾನಕ್ಕೆ ಭೇಟಿ ನೀಡಿದ ಕ್ಷಣ.',
  },

  // ==========================================
  // GROUP 4: TRIPS & OUTINGS (7 photos)
  // ==========================================
  {
    id: 'photo-018',
    filename: 'photo-018.jpg',
    titleKannada: 'ಐಸ್‌ಕ್ರೀಮ್ ಸಂಭ್ರಮ',
    group: 'trips',
    year: null,
    quality: 5,
    notes: 'ಕುಟುಂಬದೊಂದಿಗೆ ಮಧುರವಾದ ಐಸ್‌ಕ್ರೀಮ್ ಪಾರ್ಟಿ.',
  },
  {
    id: 'photo-019',
    filename: 'photo-019.jpg',
    titleKannada: 'ಖುಷಿಯ ಸವಿ ಕ್ಷಣಗಳು',
    group: 'trips',
    year: null,
    quality: 4,
    notes: 'ಔಟಿಂಗ್ ವೇಳೆ ಎಲ್ಲರ ಮುಖದಲ್ಲೂ ಅರಳಿದ ನಗು.',
  },
  {
    id: 'photo-020',
    filename: 'photo-020.jpg',
    titleKannada: 'ಶಾಪಿಂಗ್ ಮಾಲ್ ಪಯಣ',
    group: 'trips',
    year: null,
    quality: 4,
    notes: 'ಶಾಪಿಂಗ್ ಮಾಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿದ ದಿನದ ಗುಂಪು ಸೆಲ್ಫಿ.',
  },
  {
    id: 'photo-022',
    filename: 'photo-022.jpg',
    titleKannada: 'ಮರೆಯಲಾಗದ ಔಟಿಂಗ್',
    group: 'trips',
    year: null,
    quality: 5,
    notes: 'ಎಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಕುಳಿತು ಆನಂದಿಸಿದ ಸಿಹಿ ಕ್ಷಣ.',
  },
  {
    id: 'photo-023',
    filename: 'photo-023.jpg',
    titleKannada: 'ರಾತ್ರಿಯ ಪಯಣದ ನಗು',
    group: 'trips',
    year: null,
    quality: 4,
    notes: 'ಪ್ರವಾಸದ ರಾತ್ರಿಯಲ್ಲಿ ಬೆಳಕಿನ ರಂಗು ಮತ್ತು ನಗು.',
  },
  {
    id: 'photo-025',
    filename: 'photo-025.jpg',
    titleKannada: 'ಪಯಣದ ರುಚಿ',
    group: 'trips',
    year: null,
    quality: 3,
    notes: 'ಪ್ರವಾಸದ ಊಟದ ವೇಳೆಯ ಸಹಜ ಕ್ಷಣ.',
  },
  {
    id: 'photo-028',
    filename: 'photo-028.jpg',
    titleKannada: 'ಹೊರಾಂಗಣದ ರಾತ್ರಿ ಸವಾರಿ',
    group: 'trips',
    year: null,
    quality: 4,
    notes: 'ಸಂಜೆಯ ತಂಗಾಳಿಯಲ್ಲಿ ಅಪ್ಪ ಮತ್ತು ಮಗಳ ಸಂತೋಷದ ಕ್ಷಣ.',
  },
]

export const ALL_32_PHOTOS = ALL_PHOTOS // alias for backwards compatibility

export const CHAPTER_CONFIG = [
  {
    id: 'solo' as const,
    titleKannada: 'ಅಪ್ಪನ ಸೋಲೋ ನೆನಪುಗಳು',
    subtitleKannada: 'ಅಪ್ಪನ ಗಾಂಭೀರ್ಯ, ಸರಳತೆ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವದ ಸುಂದರ ನೋಟಗಳು',
    count: 10,
    badge: 'ಭಾಗ ೧',
    color: '#4A1528',
  },
  {
    id: 'family' as const,
    titleKannada: 'ಕುಟುಂಬ ಮತ್ತು ಆತ್ಮೀಯ ಕ್ಷಣಗಳು',
    subtitleKannada: 'ಅಪ್ಪ, ಅಮ್ಮ ಮತ್ತು ಮುದ್ದಿನ ಹೆಣ್ಣುಮಕ್ಕಳ ಪ್ರೀತಿಯ ನೆನಪುಗಳು',
    count: 17,
    badge: 'ಭಾಗ ೨',
    color: '#C9A84C',
  },
  {
    id: 'temples' as const,
    titleKannada: 'ಪವಿತ್ರ ದೇವಸ್ಥಾನಗಳ ದರ್ಶನ',
    subtitleKannada: 'ದೇವಸ್ಥಾನಗಳು, ಮುಡಿ ಸಮರ್ಪಣೆ ಮತ್ತು ದೇವರ ಆಶೀರ್ವಾದದ ಕ್ಷಣಗಳು',
    count: 4,
    badge: 'ಭಾಗ ೩',
    color: '#9E7D30',
  },
  {
    id: 'trips' as const,
    titleKannada: 'ಪ್ರವಾಸ ಮತ್ತು ಮಧುರ ಪಯಣ',
    subtitleKannada: 'ಐಸ್‌ಕ್ರೀಮ್ ಪಾರ್ಟಿಗಳು, ಶಾಪಿಂಗ್, ಔಟಿಂಗ್ ಮತ್ತು ಪ್ರವಾಸದ ಮಜಾ',
    count: 7,
    badge: 'ಭಾಗ ೪',
    color: '#6B2040',
  },
]

export function getPhotosByPerson(_personId: string): PhotoMeta[] {
  return []
}

export function getGalleryPhotos(): PhotoMeta[] {
  return ALL_PHOTOS
}
