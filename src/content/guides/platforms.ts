import type { Guide } from '../guides'
import { PAGE_META } from '../site'

export const PLATFORM_GUIDES: readonly Guide[] = [
  {
    slug: 'best-youtube-music-client-android-2026',
    heading: 'Best YouTube Music client for Android in 2026',
    meta: {
      title: 'Best YouTube Music client for Android in 2026 · Metrolist',
      description: 'How to install or safely upgrade Metrolist on Android without losing offline downloads, and when another Android app fits better.',
      robots: PAGE_META.home.robots,
    },
    intro: 'If you want ad-free background play, offline downloads, and Listen Together rooms on Android, start with Metrolist. If you also play lots of MP3 or FLAC files stored on your phone, check out ArchiveTune or ViTune.',
    sections: [
      {
        id: 'why-metrolist',
        heading: 'What Metrolist does on Android',
        paragraphs: [
          'Metrolist runs on Android 7 and newer. You can open it and start playing music right away without signing in to Google.',
        ],
        points: [
          'No ads, and music keeps playing when you lock your screen or switch apps.',
          'Download songs and playlists to listen offline.',
          'Listen Together rooms let you and friends play the same track in sync.',
          'Matching apps exist for iPhone, iPad, Windows, macOS, and Linux, though libraries move by manual backup instead of automatic cloud sync.',
        ],
        links: [{ label: 'Metrolist FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'other-android-choices',
        heading: 'When another Android app fits better',
        paragraphs: [
          'Metrolist is built around YouTube Music. If you need something else, these open-source Android apps cover other niches.',
        ],
        points: [
          'ArchiveTune and ViTune play MP3 and FLAC files stored on your phone alongside YouTube Music. ArchiveTune also adds crossfade and extra player styles.',
          'InnerTune is a simple Material 3 Android player with downloads, synced lyrics, speed and pitch controls, and Android Auto.',
          'SimpMusic adds listening stats, word-by-word lyrics, and desktop builds. Check its Full (includes crash reporting) and FOSS variants before installing.',
        ],
        links: [
          { label: 'ArchiveTune on GitHub', href: 'https://github.com/rukamori/ArchiveTune' },
          { label: 'ViTune on GitHub', href: 'https://github.com/bartoostveen/ViTune' },
          { label: 'InnerTune on GitHub', href: 'https://github.com/z-huang/InnerTune' },
          { label: 'SimpMusic on GitHub', href: 'https://github.com/maxrave-dev/SimpMusic' },
        ],
      },
      {
        id: 'switching-apps',
        heading: 'How to install or upgrade from Metrolist 13.x without losing downloads',
        paragraphs: [
          'Metrolist 14.x uses the same Android package ID (com.metrolist.music) as Metrolist 13.x. That means upgrading from 13.x is a normal update right over your existing app, not a separate second app.',
        ],
        warning: 'Do not uninstall Metrolist 13.x before updating. Uninstalling deletes your offline downloaded songs, and Metrolist backup files do not save downloaded audio.',
        steps: [
          'Open your current Metrolist app, go to Settings > Backup & import, and save a backup file to your phone storage as a safety net.',
          'Download Metrolist.apk from metrolist.cc or our official GitHub Releases page (not the Play Store).',
          'Tap the downloaded APK and choose Update. If Android asks, allow your browser or file manager to install apps.',
          'Open Metrolist after it finishes. Your library, likes, lyrics, and offline downloads stay intact.',
        ],
        points: [
          'If Android says "App not installed" or refuses to update, your old copy was signed with a different key (for example, a debug build or a third-party store build). Only in that case, check that your backup file is saved outside the app, uninstall the old copy (you will need to re-download offline songs), install the official APK, and restore your backup.',
          'Coming from Spotify instead? Paste a public Spotify playlist link in Settings > Backup & import. It makes a one-time copy by matching songs on YouTube Music, so check a few tracks afterward.',
        ],
        links: [
          { label: 'Official Android install docs', href: 'https://github.com/MetrolistGroup/Metrolist/blob/main/docs/install/android.md' },
          { label: 'Metrolist install and backup FAQ', href: 'https://metrolist.cc/faq' },
        ],
      },
      {
        id: 'service-limits',
        heading: 'Good to know before you switch',
        paragraphs: [
          'Every third-party YouTube Music app depends on YouTube. Changes on YouTube\'s side can temporarily break playback until a new app update comes out.',
          'Using a third-party app may violate YouTube\'s Terms of Service. Open source lets anyone inspect the code, not promise how YouTube treats your account. Premium-only audio quality still requires your own YouTube Music Premium subscription.',
        ],
        links: [{ label: 'YouTube Terms of Service', href: 'https://www.youtube.com/static?template=terms' }],
      },
    ],
  },
  {
    slug: 'youtube-music-desktop-clients',
    heading: 'YouTube Music desktop clients for Windows, macOS, and Linux',
    meta: {
      title: 'YouTube Music desktop clients · Windows, macOS, and Linux',
      description: 'Step-by-step instructions to pick the right Metrolist download for Windows, Mac, or Linux, move your library over, and compare other desktop players.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Metrolist has native desktop apps for Windows 10+, macOS 15+, and Linux. You can play music right away without signing in and download tracks for offline listening.',
    sections: [
      {
        id: 'windows',
        heading: 'Install on Windows',
        paragraphs: [
          'Most Windows PCs use the x64 build. Pick ARM64 only if you know your laptop has a Snapdragon or ARM chip.',
        ],
        steps: [
          'Open the download menu on metrolist.cc and choose Windows.',
          'Download the EXE installer if you want a normal install with a Start menu shortcut, or the ZIP if you want a portable folder.',
          'For the EXE, double-click it and follow the prompts. If Windows SmartScreen warns about an unrecognized app, click More info, then Run anyway (only do this for downloads from metrolist.cc or our official GitHub).',
          'For the ZIP, right-click it, choose Extract All, and run Metrolist from the extracted folder instead of inside the ZIP preview.',
        ],
        links: [
          { label: 'Metrolist desktop downloads', href: 'https://metrolist.cc/#platforms' },
          { label: 'Windows install docs on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist/blob/main/docs/install/windows.md' },
        ],
      },
      {
        id: 'macos',
        heading: 'Install on macOS',
        paragraphs: [
          'Metrolist needs macOS 15 or newer. First check which chip your Mac uses so you download the right file.',
        ],
        steps: [
          'Click the Apple menu in the top-left corner and open About This Mac. If it says Apple M1, M2, M3, or M4, pick Apple silicon. If it says Intel, pick Intel.',
          'Download the matching DMG from metrolist.cc or our official GitHub Releases page.',
          'Open the DMG and drag Metrolist into your Applications folder.',
          'Open Metrolist from Applications. Because the app is not from the App Store, macOS may block the first launch. Open System Settings > Privacy & Security, scroll down, and click Open Anyway.',
        ],
        links: [
          { label: 'Mac download FAQ', href: 'https://metrolist.cc/faq' },
          { label: 'macOS install docs on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist/blob/main/docs/install/macos.md' },
        ],
      },
      {
        id: 'linux',
        heading: 'Install on Linux',
        paragraphs: [
          'The official Linux download is a single AppImage file that works on most distros without installing Java or Kotlin.',
        ],
        steps: [
          'Download the x64 AppImage for standard PCs, or ARM64 for ARM devices.',
          'Right-click the file, open Properties, and turn on Allow executing file as program (or run chmod +x on it in a terminal).',
          'Double-click the AppImage to launch Metrolist.',
        ],
        points: [
          'If the Google sign-in window opens blank or does not open, install your distro\'s GTK3 and WebKitGTK 4.1 packages. Even without them, Metrolist works fine without signing in.',
          'Community packages are also documented in our GitHub Linux guide for Arch AUR, Flatpak, Homebrew, and Nix.',
        ],
        links: [
          { label: 'Linux install docs on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist/blob/main/docs/install/linux.md' },
          { label: 'Metrolist desktop FAQ', href: 'https://metrolist.cc/faq' },
        ],
      },
      {
        id: 'library-transfer',
        heading: 'Move your library from your phone to your computer',
        paragraphs: [
          'Metrolist does not sync local libraries through a cloud server. To copy your playlists and settings over, move a backup file.',
        ],
        steps: [
          'On your phone or old computer, open Settings > Backup & import and create a backup file.',
          'Copy that file to your new computer (for example by USB cable, AirDrop, LocalSend, or your own cloud drive).',
          'Open Metrolist on your computer, go to Settings > Backup & import, and restore the file.',
          'Download any songs you want offline on your computer.',
        ],
        warning: 'Restoring a backup replaces any library already on the destination computer, and backups do not include downloaded audio files. Keep the backup file private because it can contain account login tokens, and never upload it to public bug reports.',
        links: [{ label: 'Backup transfer and safety FAQ', href: 'https://metrolist.cc/faq' }],
      },
      {
        id: 'other-desktop-apps',
        heading: 'Other desktop apps to consider',
        paragraphs: [
          'If Metrolist is not quite what you want on desktop, these open-source apps are also popular.',
        ],
        points: [
          'SimpMusic has Windows, macOS, and Linux builds with listening stats and lyrics tools.',
          'Spotube uses plugins so you can choose your own music and metadata sources.',
          'FreeTube is built for watching YouTube videos, concerts, and live sets with local subscriptions.',
        ],
        links: [
          { label: 'SimpMusic on GitHub', href: 'https://github.com/maxrave-dev/SimpMusic' },
          { label: 'Spotube on GitHub', href: 'https://github.com/team-spotube/spotube' },
          { label: 'FreeTube on GitHub', href: 'https://github.com/FreeTubeApp/FreeTube' },
        ],
      },
    ],
  },
  {
    slug: 'metrolist-ios-iphone',
    heading: 'Install Metrolist on iPhone and iPad',
    meta: {
      title: 'Metrolist for iOS · YouTube Music on iPhone and iPad',
      description: 'Plain step-by-step guide to sideloading the Metrolist IPA on iPhone or iPad with SideStore, AltStore, or Sideloadly, and keeping it working every week.',
      robots: PAGE_META.home.robots,
    },
    intro: 'Apple does not allow third-party YouTube clients on the App Store, so on iPhone and iPad you install Metrolist by sideloading its IPA file. It takes a few minutes the first time, and after that you just refresh it once a week.',
    sections: [
      {
        id: 'get-the-ipa',
        heading: 'Download the iPhone file (IPA)',
        paragraphs: [
          'iPhones and iPads use .ipa files, not Android .apk files. Only download Metrolist.ipa from metrolist.cc or our official GitHub Releases page.',
        ],
        warning: 'Skip random third-party signing websites that offer a "direct install" button. They require trusting a stranger with both the app and your account.',
        links: [
          { label: 'Metrolist iOS download', href: 'https://metrolist.cc/#platforms' },
          { label: 'iOS install docs on GitHub', href: 'https://github.com/MetrolistGroup/Metrolist/blob/main/docs/install/ios.md' },
        ],
      },
      {
        id: 'choose-a-tool',
        heading: 'Pick a sideloading tool',
        paragraphs: [
          'You need a sideloading app to sign Metrolist with your Apple ID so your iPhone lets you open it. Pick one of these three tools.',
        ],
        points: [
          'SideStore needs a computer once for setup, then refreshes right on your iPhone over Wi-Fi. Pick it if you are often away from a computer.',
          'AltStore Classic pairs with AltServer on your Windows PC or Mac to install and refresh apps when you are on the same Wi-Fi.',
          'Sideloadly installs from a Windows PC or Mac and refreshes automatically when your phone is nearby.',
        ],
        links: [
          { label: 'SideStore setup guide', href: 'https://docs.sidestore.io/docs/installation/install' },
          { label: 'AltStore Classic setup', href: 'https://faq.altstore.io/altstore-classic/altserver' },
          { label: 'Sideloadly FAQ', href: 'https://sideloadly.io/faq.html' },
        ],
      },
      {
        id: 'refresh-and-trust',
        heading: 'Trust the app and refresh every 7 days',
        paragraphs: [
          'With a free Apple ID, Apple makes sideloaded apps expire after 7 days. Refreshing resets that 7-day timer without touching your music or settings.',
        ],
        steps: [
          'Install Metrolist.ipa using SideStore, AltStore, or Sideloadly.',
          'On your iPhone or iPad, open Settings > General > VPN & Device Management and tap Trust on your Apple ID profile.',
          'If iOS asks for Developer Mode, turn it on in Settings > Privacy & Security > Developer Mode and restart your phone.',
          'Refresh Metrolist at least once every 7 days (do it right before a trip if you will be away from your computer).',
        ],
        warning: 'If Metrolist stops opening after 7 days, do NOT delete the app. Deleting wipes your local library and offline downloads. Just refresh it in your sideloading tool and it will open again with all your data intact.',
        links: [
          { label: 'SideStore signing FAQ', href: 'https://docs.sidestore.io/docs/faq' },
          { label: 'Apple Developer Mode guide', href: 'https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device' },
        ],
      },
      {
        id: 'first-listen',
        heading: 'Set up your library',
        paragraphs: [
          'Open Metrolist and start playing right away without signing in, or sign in with Google if you want your YouTube Music playlists and liked songs. Premium-only audio quality still requires your own YouTube Music Premium plan.',
          'Moving from Android or desktop? Export a backup in Settings > Backup & import on your old device and restore it on your iPhone or iPad. Remember that backups do not include downloaded audio files, restoring overwrites the destination library, and backup files should stay private.',
        ],
        links: [{ label: 'Metrolist accounts and backups FAQ', href: 'https://metrolist.cc/faq' }],
      },
    ],
  },
]
