import { PhotoMeta } from '@/data/photos'

export function getPhotoSrc(photo: PhotoMeta): string {
  return `/photos/${photo.filename}`
}

export function getPhotoAlt(photo: PhotoMeta): string {
  return photo.titleKannada || 'ಕುಟುಂಬದ ನೆನಪು'
}
