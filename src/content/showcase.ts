export type ShowcaseDevice = 'ios' | 'desktop' | 'android'
export const SHOWCASE_VIEWS = [
  { key: 'home', name: 'Home' },
  { key: 'library', name: 'Library' },
  { key: 'player', name: 'Player' },
] as const
export type ShowcaseView = typeof SHOWCASE_VIEWS[number]['key']

export function screenshotPath(device: ShowcaseDevice, view: ShowcaseView, thumbnail = false) {
  return `/src/assets/kmp/${device}-${view}${thumbnail ? '-thumb' : ''}.webp`
}
