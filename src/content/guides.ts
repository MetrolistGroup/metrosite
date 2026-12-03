import { PAGE_META, type PageMeta } from './site'
import { PLATFORM_GUIDES } from './guides/platforms'
import { LIBRARY_GUIDES } from './guides/library'
import { PLAYBACK_GUIDES } from './guides/playback'

export type GuideSection = {
  id: string
  heading: string
  paragraphs: readonly string[]
  warning?: string
  steps?: readonly string[]
  points?: readonly string[]
  links?: readonly { label: string; href: string }[]
}

export type Guide = {
  slug: string
  heading: string
  meta: PageMeta
  intro: string
  sections: readonly GuideSection[]
}

export const GUIDE_INDEX_META: PageMeta = {
  title: 'YouTube Music app guides · Metrolist',
  description: 'Plain-English guides for installing Metrolist, upgrading without losing downloads, listening offline, importing Spotify playlists, using synced lyrics, and comparing YouTube Music apps.',
  robots: PAGE_META.home.robots,
}

export const GUIDE_REVIEW_DATE = '2026-12-03'
export const GUIDE_DISCLOSURE = 'Written by the Metrolist project. Third-party YouTube clients may violate YouTube\'s Terms of Service and carry account risks.'

const COMPARISON_GUIDES: readonly Guide[] = [
  {
    slug: 'metrolist-vs-archivetune',
    heading: 'Metrolist vs ArchiveTune',
    meta: {
      title: 'Metrolist vs ArchiveTune · Platforms and features',
      description: 'Quick comparison of Metrolist and ArchiveTune covering devices, local music files, lyrics, audio controls, and switching safely.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Both apps are free, open-source YouTube Music players, and ArchiveTune started from Metrolist. Pick Metrolist if you want the same app on phone and computer or want to listen with friends. Pick ArchiveTune if you only use Android and also play MP3 or FLAC files stored on your phone.',
    sections: [
      {
        id: 'devices',
        heading: 'Which devices each app works on',
        paragraphs: [
          'The biggest difference is where you can install each app.',
        ],
        points: [
          'Metrolist runs on Android 7+, iPhone and iPad, Windows 10+, macOS 15+, and Linux.',
          'ArchiveTune is for Android only.',
          'If you only use Android, you can install both and see which layout you prefer.',
        ],
        links: [
          { label: 'Metrolist on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist' },
          { label: 'ArchiveTune on GitHub', href: 'https://github.com/rukamori/ArchiveTune' },
        ],
      },
      {
        id: 'playback',
        heading: 'Music features and local files',
        paragraphs: [
          'Both apps block ads, keep playing with your screen locked, and show timed lyrics with translations and pronunciation guides. Both also include volume leveling, speed and pitch sliders, and an equalizer.',
        ],
        points: [
          'Metrolist adds offline downloads across mobile and desktop, casting to speakers, and Listen Together rooms where friends play the same song in sync.',
          'ArchiveTune adds playback for MP3 and FLAC files already stored on your Android phone, crossfade between tracks, and extra player themes and gestures.',
        ],
        links: [
          { label: 'Metrolist features', href: 'https://metrolist.cc/' },
          { label: 'ArchiveTune feature list', href: 'https://github.com/rukamori/ArchiveTune#features' },
        ],
      },
      {
        id: 'library',
        heading: 'Accounts, playlists, and backups',
        paragraphs: [
          'You can use Metrolist without signing in, or sign in with Google to pull in your YouTube Music playlists and likes. ArchiveTune also lets you switch between multiple Google accounts. Both apps support Spotify playlist import, Last.fm, ListenBrainz, and Discord status.',
          'To move a Metrolist library to another device, export a backup file in Settings > Backup & import and restore it on the new device.',
        ],
        warning: 'Backups save your playlists and settings, not downloaded audio files. Restoring a backup replaces whatever library is already on that device, so back up that device first if you want to keep it. Never share backup files publicly because they can include your login info.',
        links: [{ label: 'Metrolist library and backup FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'decision',
        heading: 'Which one to pick, and how to upgrade safely',
        paragraphs: [
          'Pick Metrolist if you want phone and desktop apps or Listen Together rooms. Pick ArchiveTune if you want local Android music files, crossfade, and extra player customization.',
          'Already on Metrolist 13.x on Android and moving to 14.x? Export a backup first, then install the official APK right over your existing app. Do not uninstall 13.x first. When the app comes from the same official source, Android updates it in place and keeps your offline downloads.',
          'Both apps are third-party YouTube clients. Using them may violate YouTube\'s Terms of Service, and Premium-only audio quality still requires your own YouTube Music Premium plan.',
        ],
        links: [
          { label: 'Upgrading from Metrolist 13.x on Android', href: 'https://metrolist.cc/guides/best-youtube-music-client-android-2026#switching-apps' },
          { label: 'Metrolist releases', href: 'https://github.com/MetrolistGroup/Metrolist/releases' },
          { label: 'ArchiveTune releases', href: 'https://github.com/rukamori/ArchiveTune/releases' },
          { label: 'YouTube Terms of Service', href: 'https://www.youtube.com/static?template=terms' },
        ],
      },
    ],
  },
  {
    slug: 'metrolist-vs-youtube-music',
    heading: 'Metrolist vs YouTube Music',
    meta: {
      title: 'Metrolist vs YouTube Music · Features and membership',
      description: 'Plain comparison between Metrolist and the official YouTube Music app for ads, background play, downloads, speakers, and account safety.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Metrolist is a free, open-source player that streams from YouTube Music. Here is what you get with Metrolist compared to the official app, and when the official app is still the safer pick.',
    sections: [
      {
        id: 'membership',
        heading: 'Ads, background play, and Premium',
        paragraphs: [
          'In the official YouTube Music app, removing ads, playing with the screen off, and downloading music all require a paid Music Premium plan. Some podcasts play in the background or download for free, though they can still include ads.',
          'Metrolist gives you ad-free playback, background play, and no-login listening for free. It does not replace a paid plan for everything, though. It cannot unlock songs blocked in your country, and Premium-only audio quality still needs your own YouTube Music Premium account.',
        ],
        links: [
          { label: 'YouTube Music Premium benefits', href: 'https://support.google.com/youtubemusic/answer/9266556?hl=en' },
          { label: 'Official background playback help', href: 'https://support.google.com/youtubemusic/answer/6313552?hl=en' },
          { label: 'Metrolist overview', href: 'https://metrolist.cc/' },
        ],
      },
      {
        id: 'offline',
        heading: 'Listening offline on trips',
        paragraphs: [
          'The official app lets Music Premium subscribers save songs for offline play, as long as the device goes online at least once every 30 days.',
          'Metrolist lets you download songs and playlists on Android, iPhone, iPad, and desktop. Wait for downloads to reach 100% before you lose signal, and remember that backups do not copy downloaded audio files when you switch devices.',
        ],
        links: [
          { label: 'Official download rules', href: 'https://support.google.com/youtubemusic/answer/6313535?hl=en' },
          { label: 'Metrolist offline listening guide', href: 'https://metrolist.cc/guides/metrolist-offline-downloads' },
        ],
      },
      {
        id: 'devices',
        heading: 'Phones, computers, cars, and speakers',
        paragraphs: [
          'Where you listen often decides which app fits better.',
        ],
        points: [
          'Metrolist gives you native apps for Android, iOS, Windows, macOS, and Linux, plus Listen Together rooms and casting via Chromecast, DLNA, and FCast. On iPhone and iPad, you have to sideload it instead of using the App Store.',
          'The official YouTube Music app has built-in support for smart speakers, TVs, game consoles, and car screens without extra setup.',
        ],
        links: [
          { label: 'YouTube Music supported devices', href: 'https://support.google.com/youtubemusic/answer/9231765?hl=en' },
          { label: 'Metrolist releases', href: 'https://github.com/MetrolistGroup/Metrolist/releases' },
        ],
      },
      {
        id: 'choice',
        heading: 'Which one should you use?',
        paragraphs: [
          'Use Metrolist if you want a free open-source player, optional sign-in, synced lyrics, Listen Together rooms, and desktop apps. Keep in mind that YouTube changes can occasionally break third-party apps until an update comes out, and using a third-party app may violate YouTube\'s Terms of Service.',
          'Use the official app if you want official support, App Store or Play Store updates, and guaranteed smart speaker or car integration.',
        ],
        links: [
          { label: 'Music Premium vs YouTube Premium', href: 'https://support.google.com/youtubemusic/answer/6305537?hl=en' },
          { label: 'Metrolist on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist' },
          { label: 'YouTube Terms of Service', href: 'https://www.youtube.com/static?template=terms' },
        ],
      },
    ],
  },
  {
    slug: 'youtube-music-alternatives',
    heading: '10 YouTube Music clients and alternatives',
    meta: {
      title: '10 YouTube Music clients and alternatives · Metrolist',
      description: 'Plain summary of Metrolist, ArchiveTune, InnerTune, SimpMusic, Harmony Music, Musify, ViTune, Spotube, NewPipe, and FreeTube with links to each project.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Metrolist is first because we build it, but several other open-source apps are worth knowing about. Here is what each one is good at and what to watch out for, with links straight to the official GitHub pages.',
    sections: [
      {
        id: 'metrolist',
        heading: 'Metrolist',
        paragraphs: [
          'Our app for Android 7+, iOS, Windows 10+, macOS 15+, and Linux. It gives you ad-free background play, offline downloads, word-by-word lyrics, and Listen Together rooms without requiring a Google login.',
        ],
        points: [
          'Pick it if you want one music app across phone and computer, or want to listen in sync with friends.',
          'Moving a local library between devices uses manual backup files, and backups do not include downloaded audio.',
        ],
        links: [{ label: 'Metrolist on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist' }],
      },
      {
        id: 'archivetune',
        heading: 'ArchiveTune',
        paragraphs: [
          'An Android music app that plays both YouTube Music and local audio files already saved on your phone. It has synced and translated lyrics, crossfade, speed and pitch controls, Spotify import, Last.fm, ListenBrainz, and Discord status.',
        ],
        points: [
          'Pick it if you keep MP3 or FLAC files on Android and want extra player themes.',
          'It runs on Android only.',
        ],
        links: [{ label: 'ArchiveTune on GitHub', href: 'https://github.com/rukamori/ArchiveTune' }],
      },
      {
        id: 'innertune',
        heading: 'InnerTune',
        paragraphs: [
          'An Android player with a clean Material 3 layout, optional login, background play, downloads, synced and translated lyrics, speed and pitch controls, and Android Auto support.',
        ],
        points: [
          'Pick it if you want a straightforward Material 3 player on Android.',
          'Last.fm and ListenBrainz scrobbling require a separate scrobbler app.',
        ],
        links: [{ label: 'InnerTune on GitHub', href: 'https://github.com/z-huang/InnerTune' }],
      },
      {
        id: 'simpmusic',
        heading: 'SimpMusic',
        paragraphs: [
          'A YouTube Music app for Android, Windows, macOS, and Linux with offline downloads, word-by-word lyrics, listening stats, playlist imports, and audio effects.',
        ],
        points: [
          'Pick it if you want listening stats and detailed lyrics tools.',
          'It ships in Full (with crash reporting and Last.fm) and FOSS builds, and desktop builds are still marked beta.',
        ],
        links: [{ label: 'SimpMusic on GitHub', href: 'https://github.com/maxrave-dev/SimpMusic' }],
      },
      {
        id: 'harmony-music',
        heading: 'Harmony Music',
        paragraphs: [
          'A player for Android, Windows, and Linux with no-login listening, background playback, downloads, lyrics, an equalizer, and YouTube link imports.',
        ],
        points: [
          'Its GitHub page states that the project is no longer maintained, so future YouTube changes may break it permanently.',
        ],
        links: [{ label: 'Harmony Music on GitHub', href: 'https://github.com/anandnet/Harmony-Music' }],
      },
      {
        id: 'musify',
        heading: 'Musify',
        paragraphs: [
          'An Android app with beta builds for Windows and Linux. It includes search, offline listening, Spotify playlist import, radio stations, lyrics, and equalizer presets.',
        ],
        points: [
          'Pick it if you like radio stations and importing playlists.',
          'Desktop builds are beta, and music sources come from plugins you choose to enable.',
        ],
        links: [{ label: 'Musify on GitHub', href: 'https://github.com/gokadzev/Musify' }],
      },
      {
        id: 'vitune',
        heading: 'ViTune',
        paragraphs: [
          'An Android player that combines YouTube Music with local music files on your phone, with offline caching, editable lyrics, volume leveling, and Android Auto.',
        ],
        points: [
          'Pick it if you mix local files with streaming or like editing lyrics yourself.',
          'Use the current bartoostveen GitHub page so you get recent builds.',
        ],
        links: [{ label: 'ViTune on GitHub', href: 'https://github.com/bartoostveen/ViTune' }],
      },
      {
        id: 'spotube',
        heading: 'Spotube',
        paragraphs: [
          'A plugin-based music player for Android, sideloaded iOS, Windows, macOS, and Linux. Plugins provide the music catalog, playlists, and audio streams.',
        ],
        points: [
          'Pick it if you want to choose and combine your own music source plugins.',
          'Older blog posts describe an older Spotify-plus-YouTube version, so check the current team-spotube page before installing.',
        ],
        links: [{ label: 'Spotube on GitHub', href: 'https://github.com/team-spotube/spotube' }],
      },
      {
        id: 'newpipe',
        heading: 'NewPipe',
        paragraphs: [
          'A lightweight Android app for YouTube, YouTube Music, SoundCloud, Bandcamp, PeerTube, and media.ccc.de. It supports background audio, video, downloads, and local playlists without an account.',
        ],
        points: [
          'Pick it if you switch between YouTube videos and music across several sites with everything saved locally.',
          'Playlists stay on your phone only, and F-Droid builds cannot update directly over GitHub builds.',
        ],
        links: [{ label: 'NewPipe on GitHub', href: 'https://github.com/TeamNewPipe/NewPipe' }],
      },
      {
        id: 'freetube',
        heading: 'FreeTube',
        paragraphs: [
          'A desktop YouTube app for Windows 10+, macOS 12+, and Linux. It gives you ad-free video playback, local subscriptions, and local playlists without signing in.',
        ],
        points: [
          'Pick it if you mostly watch concerts, live sets, and music videos on a computer.',
          'It is built for YouTube videos rather than a YouTube Music library, and YouTube still sees your IP address when you stream.',
        ],
        links: [{ label: 'FreeTube on GitHub', href: 'https://github.com/FreeTubeApp/FreeTube' }],
      },
    ],
  },
]

export const GUIDE_COLLECTIONS = [
  { id: 'comparisons', heading: 'Comparisons and alternatives', guides: COMPARISON_GUIDES },
  { id: 'platforms', heading: 'Platforms and installation', guides: PLATFORM_GUIDES },
  { id: 'library', heading: 'Your library and downloads', guides: LIBRARY_GUIDES },
  { id: 'playback', heading: 'Listen Together and lyrics', guides: PLAYBACK_GUIDES },
] as const

export const GUIDES: readonly Guide[] = GUIDE_COLLECTIONS.flatMap(collection => collection.guides)

export function getRelatedGuides(slug: string): readonly Guide[] {
  const collection = GUIDE_COLLECTIONS.find(({ guides }) => guides.some(guide => guide.slug === slug))
  return collection?.guides.filter(guide => guide.slug !== slug).slice(0, 3) ?? []
}
