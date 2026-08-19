export interface FamilyMember {
  id: string
  name: string
  nameKannada: string
  role: string
  roleKannada: string
  born: number | null
  photoIds: string[]
  color: string
}

export interface FamilyData {
  father: FamilyMember
  mother: FamilyMember
  daughters: FamilyMember[]
}

export const FAMILY: FamilyData = {
  father: {
    id: 'F',
    name: 'Manjunatha',
    nameKannada: 'ಮಂಜುನಾಥ್',
    role: 'Father',
    roleKannada: 'ಅಪ್ಪ',
    born: 1985,
    photoIds: [],
    color: '#4A1528',
  },
  mother: {
    id: 'W',
    name: 'Shobharani',
    nameKannada: 'ಶೋಭಾರಾಣಿ',
    role: 'Mother',
    roleKannada: 'ಅಮ್ಮ',
    born: null,
    photoIds: [],
    color: '#C9A84C',
  },
  daughters: [
    {
      id: 'ELD',
      name: 'Hemashree',
      nameKannada: 'ಹೇಮಶ್ರೀ',
      role: 'First Daughter',
      roleKannada: 'ಮೊದಲ ಮಗಳು',
      born: 2006,
      photoIds: [],
      color: '#E8C4B8',
    },
    {
      id: 'TD1',
      name: 'Dharani',
      nameKannada: 'ಧರಣಿ',
      role: 'Twin Daughter',
      roleKannada: 'ಅವಳಿ ಮಗಳು',
      born: 2009,
      photoIds: [],
      color: '#9E7D30',
    },
    {
      id: 'TD2',
      name: 'Dharshini',
      nameKannada: 'ಧರ್ಶಿನಿ',
      role: 'Twin Daughter',
      roleKannada: 'ಅವಳಿ ಮಗಳು',
      born: 2009,
      photoIds: [],
      color: '#9E7D30',
    },
  ],
}

export const BIRTHDAY = {
  year: 1985,
  month: 8,
  day: 20,
  age2026: 41,
  birthdayDate: new Date(2026, 7, 20), // August 20, 2026
}
