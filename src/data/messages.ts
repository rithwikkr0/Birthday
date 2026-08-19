export interface Message {
  id: string
  fromKannada: string
  toKannada: string
  messageKannada: string
  isPlaceholder: boolean
}

// PLACEHOLDER MESSAGES — Replace with real messages before launch
export const MESSAGES: Message[] = [
  {
    id: 'wife',
    fromKannada: 'ಶೋಭಾರಾಣಿ',
    toKannada: 'ಅಪ್ಪಾ',
    messageKannada:
      'ಈ 21 ವರ್ಷಗಳಲ್ಲಿ ನೀವು ನನಗೆ ಜೀವನದ ಶಕ್ತಿ ಕೊಟ್ಟಿದ್ದೀರಿ. ಮೂರು ಹೆಣ್ಣುಮಕ್ಕಳ ಜೊತೆ ಈ ಕುಟುಂಬವನ್ನು ಕಟ್ಟಿ ಬೆಳೆಸಿದ್ದೀರಿ. ನಿಮ್ಮ 41ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು. ❤️',
    isPlaceholder: true,
  },
  {
    id: 'hemashree',
    fromKannada: 'ಹೇಮಶ್ರೀ',
    toKannada: 'ಅಪ್ಪಾ',
    messageKannada:
      'ಅಪ್ಪಾ, ನೀವು ನನ್ನ ಮೊದಲ ಹೀರೋ. ನನ್ನ ಪ್ರತಿ ಕ್ಷಣದಲ್ಲೂ ನೀವು ಇದ್ದೀರಿ. ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು ಅಪ್ಪಾ! ❤️',
    isPlaceholder: true,
  },
  {
    id: 'dharani',
    fromKannada: 'ಧರಣಿ',
    toKannada: 'ಅಪ್ಪಾ',
    messageKannada:
      'ಅಪ್ಪಾ, ನಿಮ್ಮ ನಗು ನಮ್ಮ ಮನೆಯ ಬೆಳಕು. ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು! ❤️',
    isPlaceholder: true,
  },
  {
    id: 'dharshini',
    fromKannada: 'ಧರ್ಶಿನಿ',
    toKannada: 'ಅಪ್ಪಾ',
    messageKannada:
      'ಅಪ್ಪಾ, ನೀವು ಇಲ್ಲದಿದ್ದರೆ ನಮ್ಮ ಕುಟುಂಬವಿಲ್ಲ. ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು! ❤️',
    isPlaceholder: true,
  },
]
