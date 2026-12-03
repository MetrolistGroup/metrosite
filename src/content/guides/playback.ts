import type { Guide } from '../guides'
import { PAGE_META } from '../site'

export const PLAYBACK_GUIDES: readonly Guide[] = [
  {
    slug: 'metrolist-listen-together',
    heading: 'Listen to YouTube Music with friends in Metrolist',
    meta: {
      title: 'Metrolist Listen Together · Shared YouTube Music playback',
      description: 'Simple steps to host or join a Listen Together room in Metrolist, share a room code, and fix links or playback that go out of sync.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Listen Together lets you and your friends hear the same song at the exact same time. One person hosts a room, shares a link or code, and everyone stays in sync.',
    sections: [
      {
        id: 'create-a-room',
        heading: 'Start a room (for the host)',
        paragraphs: [
          'Only share your room link or code with people you want in the session.',
        ],
        steps: [
          'Open Listen Together in Metrolist and tap Create Room.',
          'Copy the invite link or room code and send it to your friends.',
          'Open room settings if you want to control whether guests can pause, skip, or add songs to the queue.',
        ],
        points: [
          'Guests can suggest songs for the shared queue. If a guest\'s play or skip buttons are greyed out, the host has not enabled guest controls.',
        ],
        links: [{ label: 'Listen Together overview', href: 'https://metrolist.cc/#features' }],
      },
      {
        id: 'join-with-a-code',
        heading: 'Join a room (for guests)',
        paragraphs: [
          'The fastest way to join is to tap the invite link on a device that already has Metrolist installed. If your phone opens the link in a web browser instead, use the room code manually.',
        ],
        steps: [
          'Copy the room code from the message or browser page.',
          'Open Metrolist and go to Listen Together.',
          'Tap Join Room, paste the code, and join.',
        ],
        points: [
          'On Android, automatic link opening depends on whether Metrolist is allowed to open supported links in system app settings. On iPhone, sideloaded apps can also open links in Safari instead. Pasting the code always works.',
        ],
        links: [{ label: 'Listen Together join page', href: 'https://metrolist.cc/listen' }],
      },
      {
        id: 'playback-and-connection',
        heading: 'How syncing works',
        paragraphs: [
          'Listen Together only syncs which song is playing and the timestamp. Each person\'s device streams the audio directly from YouTube Music, so everyone needs their own internet connection.',
          'If a track fails for one friend, check whether their internet dropped or the song is blocked in their country. Give them a few seconds to catch up instead of rapidly tapping play and pause.',
        ],
        links: [{ label: 'Metrolist playback FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'room-troubleshooting',
        heading: 'Quick fixes when a room will not connect',
        paragraphs: [
          'A sync server keeps the room matched while you are inside, and your personal library stays on your device. Leave the room any time to go back to solo listening.',
        ],
        points: [
          'If a room code is rejected, ask the host for a fresh code and check that everyone is on a recent version of Metrolist.',
          'If you keep disconnecting, check Wi-Fi or mobile data first. Do not clear app data or uninstall Metrolist, because that wipes your library and downloads.',
        ],
        links: [
          { label: 'Listen Together join page', href: 'https://metrolist.cc/listen' },
          { label: 'Metrolist privacy policy', href: 'https://metrolist.cc/privacy' },
        ],
      },
    ],
  },
  {
    slug: 'metrolist-synced-lyrics',
    heading: 'Synced lyrics and translation in Metrolist',
    meta: {
      title: 'YouTube Music lyrics in Metrolist · Sync and translation',
      description: 'How word-synced lyrics, translations, and pronunciation guides work in Metrolist, and how to fix lyrics that do not match the song.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Metrolist can follow along with lyrics line by line or word by word, translate foreign songs into your language, and show pronunciation in Latin letters so you can sing along.',
    sections: [
      {
        id: 'lyric-timing',
        heading: 'Three types of lyrics you will see',
        paragraphs: [
          'The style you get depends on what the lyric provider has for that song.',
        ],
        points: [
          'Plain lyrics show the full text without timing.',
          'Line-synced lyrics highlight one line at a time as the song plays.',
          'Word-synced lyrics highlight each word as it is sung.',
          'If a song only has plain lyrics or bad timing, open the lyrics menu and switch to another lyric source.',
        ],
        links: [{ label: 'Metrolist synced lyrics overview', href: 'https://metrolist.cc/#features' }],
      },
      {
        id: 'translation',
        heading: 'Turn on lyrics translation',
        paragraphs: [
          'Translations help you follow what a song means, though slang and wordplay can be rough, so keeping the original lines visible helps.',
        ],
        steps: [
          'Open Settings > Lyrics in Metrolist.',
          'Pick your target language and choose a translation provider.',
          'Open the lyrics screen on a song to view the translated lines.',
        ],
        points: [
          'If you connect an external AI provider with your own API key, check its pricing and privacy policy first because the lyric text goes to that provider\'s servers.',
        ],
        links: [{ label: 'Metrolist privacy policy', href: 'https://metrolist.cc/privacy' }],
      },
      {
        id: 'romanization',
        heading: 'Read pronunciation with romanization',
        paragraphs: [
          'Romanization writes out how non-Latin scripts like Japanese, Korean, or Russian sound using Latin letters. It helps you sing along, while translation tells you what the words mean.',
          'Turn it on in Settings > Lyrics or straight from the lyrics menu. Word-by-word highlighting still works when the song has word timing.',
        ],
        links: [{ label: 'Metrolist lyrics features', href: 'https://metrolist.cc/#features' }],
      },
      {
        id: 'fix-a-mismatch',
        heading: 'Fix lyrics that are early, late, or wrong',
        paragraphs: [
          'Live recordings, remixes, and music videos often have extra intros or different song lengths than the studio track.',
        ],
        points: [
          'If the words are completely wrong, open the lyrics menu and try a different lyric provider, or edit the title and artist used for the search.',
          'If the words are right but slightly early or late, use the lyrics offset slider in the lyrics menu to nudge the timing forward or back.',
          'If lyrics drift halfway through the song, switching to another lyric source works better than an offset because an offset shifts the whole song by the same amount.',
        ],
        links: [{ label: 'Metrolist playback features', href: 'https://metrolist.cc/#features' }],
      },
    ],
  },
]
