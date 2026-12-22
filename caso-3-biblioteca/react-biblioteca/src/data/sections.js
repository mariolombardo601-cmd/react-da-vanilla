import viteLogo from '../assets/vite.svg'
import reactLogo from '../assets/react.svg'

export const sections = [
  {
    title: 'Documentation',
    text: 'Your questions, answered',
    icon: '/icons.svg#documentation-icon',
    links: [
      {
        label: 'Explore Vite',
        url: 'https://vite.dev/',
        icon: viteLogo,
      },
      {
        label: 'Learn more',
        url: 'https://react.dev/',
        icon: reactLogo,
      },
    ],
  },
  {
    title: 'Connect with us',
    text: 'Join the Vite community',
    icon: '/icons.svg#social-icon',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/vitejs/vite',
        icon: '/icons.svg#github-icon',
      },
      {
        label: 'Discord',
        url: 'https://chat.vite.dev/',
        icon: '/icons.svg#discord-icon',
      },
      {
        label: 'X.com',
        url: 'https://x.com/vite_js',
        icon: '/icons.svg#x-icon',
      },
      {
        label: 'Bluesky',
        url: 'https://bsky.app/profile/vite.dev',
        icon: '/icons.svg#bluesky-icon',
      },
    ],
  },
]
