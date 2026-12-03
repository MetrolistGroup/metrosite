import type { Guide } from '../guides'
import { PAGE_META } from '../site'

export const LIBRARY_GUIDES: readonly Guide[] = [
  {
    slug: 'metrolist-offline-downloads',
    heading: 'How to listen offline with Metrolist',
    meta: {
      title: 'Offline YouTube Music listening with Metrolist',
      description: 'Step-by-step guide to downloading songs and playlists in Metrolist, how downloads differ from cache, and how to avoid losing offline tracks.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Download your songs before you leave Wi-Fi or cell service. Once a download finishes, it plays offline on Android, iPhone, iPad, or desktop.',
    sections: [
      {
        id: 'save-the-audio',
        heading: 'Download songs before you go offline',
        paragraphs: [
          'Downloads stay only on the device where you save them. Downloading a playlist on your laptop will not put those songs on your phone.',
        ],
        steps: [
          'Connect to Wi-Fi or mobile data and open the song, album, or playlist you want.',
          'Tap the Download button and wait until every track finishes.',
          'Before a flight or road trip, turn on airplane mode and play two or three downloaded tracks to be sure they saved cleanly.',
        ],
        links: [{ label: 'Metrolist offline playback FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'downloads-and-cache',
        heading: 'Downloads vs cache (do not rely on cache for trips)',
        paragraphs: [
          'Metrolist keeps two kinds of saved audio, and they behave very differently when you have no signal.',
        ],
        points: [
          'Downloads save the full song on purpose so it stays available offline.',
          'Cache only holds audio from songs you recently played so repeat plays load faster. If you skipped a song halfway through, the rest of the track may be missing.',
          'Check that you have enough free storage before downloading big playlists.',
        ],
        warning: 'Uninstalling Metrolist or tapping "Clear storage / Clear data" in phone settings deletes all your downloaded songs.',
        links: [{ label: 'Metrolist features', href: 'https://metrolist.cc/#features' }],
      },
      {
        id: 'moving-a-library',
        heading: 'What happens when you switch phones or computers',
        paragraphs: [
          'A Metrolist backup file copies your playlists, library, and settings, not the downloaded MP3 or audio files. After you restore a backup on a new device, download the playlists you want offline there.',
          'Back up the new device first if it already has playlists you want to keep, because restoring replaces its library. Keep backup files private since they can contain account credentials.',
        ],
        links: [{ label: 'What a Metrolist backup includes', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'quality-and-access',
        heading: 'If a download fails or sounds lower quality',
        paragraphs: [
          'Songs come directly from YouTube Music, so a track can fail to download if your internet drops or if YouTube blocks that song in your country. Retry failed tracks while you are still online.',
          'Higher Premium-only audio quality still requires your own YouTube Music Premium account. Metrolist does not bypass DRM or unlock paid tiers.',
        ],
        links: [{ label: 'Metrolist FAQ', href: 'https://metrolist.cc/faq' }],
      },
    ],
  },
  {
    slug: 'import-spotify-playlists-metrolist',
    heading: 'Import Spotify playlists into Metrolist',
    meta: {
      title: 'How to import Spotify playlists into Metrolist',
      description: 'Step-by-step instructions to copy a Spotify playlist into Metrolist with a share link, fix mismatched songs, and download it for offline play.',
      robots: PAGE_META.home.robots,
    },
    intro: 'You can copy any public Spotify playlist into Metrolist by pasting its share link. Metrolist reads the song list and looks up each track on YouTube Music.',
    sections: [
      {
        id: 'copy-the-link',
        heading: 'Copy the playlist link from Spotify',
        paragraphs: [
          'Make sure you copy the link to the whole playlist, not a single song inside it.',
        ],
        steps: [
          'Open the playlist in Spotify.',
          'Make sure the playlist is set to Public (Metrolist cannot read private Spotify playlists). Only switch it to public if you are fine with the link being readable.',
          'Tap Share, then Copy link.',
        ],
        links: [{ label: 'Metrolist Spotify import FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'run-the-import',
        heading: 'Paste the link into Metrolist',
        paragraphs: [
          'Keep your internet connection on while Metrolist searches YouTube Music for each song. Big playlists with hundreds of tracks take a few minutes.',
        ],
        steps: [
          'Open Metrolist and go to Settings > Backup & import.',
          'Choose the playlist import option and paste your Spotify link.',
          'Wait for the import to finish before starting it again.',
        ],
        points: [
          'If the import stops halfway, open your library first to see what already imported so you do not create duplicate playlists.',
        ],
        links: [{ label: 'Metrolist library and import FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'check-the-recordings',
        heading: 'Check for wrong versions or missing tracks',
        paragraphs: [
          'Because Metrolist searches YouTube Music by song name and artist, automatic matching is fast but not 100% perfect.',
        ],
        points: [
          'Skim a few songs to make sure Metrolist did not pick a live version, remix, or music video instead of the studio track. Swap any wrong match manually.',
          'Missing tracks usually mean the song is not on YouTube Music in your country, or it was a local audio file on your computer that Spotify cannot share online.',
        ],
        links: [
          { label: 'Metrolist import FAQ', href: 'https://metrolist.cc/faq' },
          { label: 'Spotify local files help', href: 'https://support.spotify.com/us/article/local-files/' },
        ],
      },
      {
        id: 'after-importing',
        heading: 'Download it if you want it offline',
        paragraphs: [
          'Importing only copies the list of songs. It does not copy audio files from Spotify or keep the playlist synced later.',
          'If you want the playlist offline, tap Download on the new playlist inside Metrolist. Keep your original Spotify playlist around until you are happy with the imported copy.',
        ],
        links: [{ label: 'How offline downloads work', href: 'https://metrolist.cc/guides/metrolist-offline-downloads' }],
      },
    ],
  },
  {
    slug: 'youtube-music-without-google-account',
    heading: 'Use YouTube Music in Metrolist without a Google account',
    meta: {
      title: 'YouTube Music without a Google account · Metrolist',
      description: 'What works in Metrolist without logging in, when signing in is worth it, and what YouTube still sees when you stream.',
      robots: PAGE_META.home.robots,
    },
    intro: 'You do not need a Google account to use Metrolist. Open the app, search for songs, listen with your screen off, and download tracks right away.',
    sections: [
      {
        id: 'start-listening',
        heading: 'What works without signing in',
        paragraphs: [
          'Almost every core feature works out of the box with no login.',
        ],
        points: [
          'Search for songs, albums, artists, and podcasts.',
          'Play music without ads, even with your screen locked.',
          'Save local playlists and download tracks for offline listening.',
          'Use synced lyrics, Listen Together rooms, and audio controls.',
          'You still need internet to search and stream, and YouTube region or age restrictions still apply.',
        ],
        links: [{ label: 'Metrolist sign-in FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'when-sign-in-helps',
        heading: 'When signing in is useful',
        paragraphs: [
          'Sign in with Google only if you want your existing YouTube Music playlists, liked songs, and subscriptions to appear automatically, or if you have YouTube Music Premium and want Premium-only audio quality.',
          'If you stay signed out, your playlists live on your device only. Use Settings > Backup & import to copy them to a new phone or computer. Remember that backups skip downloaded audio files, restoring overwrites the destination library, and backup files should stay private.',
        ],
        links: [{ label: 'Accounts and backups FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'privacy',
        heading: 'No account does not mean anonymous',
        paragraphs: [
          'Skipping Google sign-in keeps your Google account separate from what you listen to, but it does not hide your connection.',
        ],
        points: [
          'Your device still connects directly to YouTube to search and stream music, so YouTube and Google see normal network details like your IP address.',
          'Lyrics providers and optional extras like Discord or Last.fm only receive requests if you use them.',
          'Optional Sentry crash reports are off by default unless you turn them on.',
        ],
        links: [
          { label: 'Metrolist privacy policy', href: 'https://metrolist.cc/privacy' },
          { label: 'Google privacy policy', href: 'https://policies.google.com/privacy' },
        ],
      },
      {
        id: 'premium-and-account-risk',
        heading: 'Account risk if you do sign in',
        paragraphs: [
          'If you choose to sign in with Google, keep in mind that third-party apps may violate YouTube\'s Terms of Service. Open-source code lets you see what Metrolist sends, not guarantee how YouTube treats third-party clients.',
          'Premium-only audio quality always requires your own YouTube Music Premium subscription.',
        ],
        links: [{ label: 'YouTube Terms of Service', href: 'https://www.youtube.com/static?template=terms' }],
      },
    ],
  },
]
