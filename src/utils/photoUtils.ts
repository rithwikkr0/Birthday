import { PhotoMeta } from '@/data/photos'

// All photos are stored in the originals directory
// This function returns the correct import path
export function getPhotoSrc(photo: PhotoMeta): string {
  return `/photos/${photo.filename}`
}

export function getPhotoAlt(photo: PhotoMeta): string {
  if (photo.captionKannada) return photo.captionKannada
  if (photo.people.length === 0) return 'ಕುಟುಂಬದ ನೆನಪು'
  return 'ಕುಟುಂಬದ ನೆನಪು'
}
