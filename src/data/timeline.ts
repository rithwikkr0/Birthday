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
    descriptionKannada: '20 ಆಗಸ್ಟ್ 1985 — ಮಂಜುನಾಥ್ ಅವರ ಜನನ',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'marriage',
    year: 2005,
    titleKannada: 'ಶೋಭಾರಾಣಿ ಜೊತೆ ಮದುವೆ',
    descriptionKannada: '2005 — ಮಂಜುನಾಥ್ ಮತ್ತು ಶೋಭಾರಾಣಿ ಅವರ ದಾಂಪತ್ಯ ಜೀವನದ ಆರಂಭ',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'hemashree',
    year: 2006,
    titleKannada: 'ಹೇಮಶ್ರೀ ಜನಿಸಿದಳು',
    descriptionKannada: '2006 — ಮೊದಲ ಮಗಳು ಹೇಮಶ್ರೀಯ ಆಗಮನ, ಅಪ್ಪನಾದ ಸಂಭ್ರಮ',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'twins',
    year: 2009,
    titleKannada: 'ಧರಣಿ ಮತ್ತು ಧರ್ಶಿನಿ',
    descriptionKannada: '2009 — ಅವಳಿ ಹೆಣ್ಣುಮಕ್ಕಳು ಧರಣಿ ಮತ್ತು ಧರ್ಶಿನಿಯ ಜನನ',
    photoId: null,
    isCurrentMilestone: false,
    isFuture: false,
  },
  {
    id: 'birthday41',
    year: 2026,
    titleKannada: '41ನೇ ಹುಟ್ಟುಹಬ್ಬ',
    descriptionKannada: '20 ಆಗಸ್ಟ್ 2026 — ಅಪ್ಪನ 41ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಮಹೋತ್ಸವ',
    photoId: null,
    isCurrentMilestone: true,
    isFuture: false,
  },
]
