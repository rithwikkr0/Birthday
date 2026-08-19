export interface TimelineEvent {
  id: string
  year: number | string
  titleKannada: string
  descriptionKannada: string
  photoId: string | null
  isCurrentMilestone: boolean
  isFuture: boolean
}

export const TIMELINE: TimelineEvent[] = [
  {
    id: 'birth',
    year: 1985,
    titleKannada: 'ಅಪ್ಪನ ಜನನ',
    descriptionKannada: '20 ಆಗಸ್ಟ್ 1985 — ಮಂಜುನಾಥ್ ಜನಿಸಿದರು',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'marriage',
    year: 2005,
    titleKannada: 'ಶೋಭಾರಾಣಿ ಜೊತೆ ಮದುವೆ',
    descriptionKannada: '2005 — ಎರಡು ಜೀವಗಳು ಒಂದಾದವು',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'hemashree',
    year: 2006,
    titleKannada: 'ಹೇಮಶ್ರೀ ಜನಿಸಿದಳು',
    descriptionKannada: '2006 — ನಮ್ಮ ಮೊದಲ ಮಗಳು',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'twins',
    year: 2009,
    titleKannada: 'ಧರಣಿ ಮತ್ತು ಧರ್ಶಿನಿ',
    descriptionKannada: '2009 — ಎರಡು ಚಿಕ್ಕ ಸೂರ್ಯಗಳು ನಮ್ಮ ಮನೆಗೆ ಬಂದರು',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'birthday41',
    year: 2026,
    titleKannada: '41ನೇ ಹುಟ್ಟುಹಬ್ಬ',
    descriptionKannada: 'ಆಗಸ್ಟ್ 20, 2026 — ಮಂಜುನಾಥ್ 41 ವರ್ಷ',
    photoId: null,
    isCurrentMilestone: true,
    isFuture: false,
  },
  {
    id: 'new-house',
    year: 'ಪ್ರಸ್ತುತ',
    titleKannada: 'ಹೊಸ ಮನೆಯ ಕನಸು',
    descriptionKannada: 'ನಮ್ಮ ಕುಟುಂಬದ ಹೊಸ ಅಧ್ಯಾಯ ಆರಂಭವಾಗಿದೆ',
    photoId: null,
    isCurrentMilestone: true,
    isFuture: false,
  },
]
