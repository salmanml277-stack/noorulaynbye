export const chapters = [
  { title: 'The beginning', href: '#story' },
  { title: 'Beautiful memories', href: '#memories' },
  { title: 'Silent nights', href: '#nights' },
  { title: 'Unspoken feelings', href: '#letter' },
  { title: 'Healing', href: '#healing' },
  { title: 'Acceptance', href: '#healing' },
  { title: 'Peace', href: '#ending' },
]

export const supportNotes = [
  {
    title: 'Your education',
    body: 'I wanted to encourage your learning and share useful educational resources when I could. Your effort was always yours.',
  },
  {
    title: 'Your Medicine journey',
    body: 'I believed in your dedication and hoped you would have room to keep moving toward the work you care about.',
  },
  {
    title: 'Your ambitions',
    body: 'I was glad to celebrate the future you imagined. Nothing I offered was a bargain, and nothing is owed in return.',
  },
]

export const letter = {
  greeting: 'Dear Noorul Ayn,',
  paragraphs: [
    'There is something I never really knew how to explain.',
    'For a long time, I kept many feelings inside me. I smiled, continued working, studied, pursued my dreams and tried to move forward.',
    'But there were nights when I couldn’t sleep, moments when memories returned unexpectedly, and days when pretending to be okay was harder than anyone could imagine.',
    'I supported your dreams because I genuinely wanted to see you succeed. Every little thing I did came from a sincere place in my heart.',
    'I am not telling you this to make you feel guilty or responsible for my feelings.',
    'I just wanted to share that behind my silence, there was a person struggling to put his emotions into words.',
    'I respect your decisions and your happiness. You don’t owe me anything, not even a reply.',
  ],
  signoff: 'Take care of yourself.',
  signature: 'Salman',
  boundary: 'This letter asks for no reply, no decision, and nothing in return.',
}

export const closingLines = [
  'I wish you happiness, wherever life takes you.',
  'And I hope I find peace along my own journey.',
  'Thank you for the memories. Take care of yourself.',
]

export const galleryImages = [
  {
    src: `${import.meta.env.BASE_URL}images/webp/quiet-shore.webp`,
    alt: 'A solitary figure at the water’s edge beneath a warm dusk sky.',
    caption: 'The beginning',
  },
  {
    src: `${import.meta.env.BASE_URL}images/webp/white-rose.webp`,
    alt: 'A pale rose with petals falling softly against a dark background.',
    caption: 'A memory, held gently',
  },
  {
    src: `${import.meta.env.BASE_URL}images/webp/rainy-window.webp`,
    alt: 'A quiet silhouette beside a rain-streaked window in blue night light.',
    caption: 'The nights that passed',
  },
]

export const memoryGallery = [
  {
    src: `${import.meta.env.BASE_URL}media/memory-01.webp`,
    alt: 'A first-quarter moon phase graphic against a black background.',
    caption: 'A date beneath the moon',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-02.webp`,
    alt: 'A portrait of Noorul Ayn in a mauve headscarf.',
    caption: 'A moment in the light',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-03.webp`,
    alt: 'Two students sitting together with books in a classroom.',
    caption: 'A quiet study moment',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-04.webp`,
    alt: 'A handwritten Tamil poem on lined paper.',
    caption: 'Words left on paper',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-05.webp`,
    alt: 'Another page of handwritten Tamil poetry.',
    caption: 'Another page, kept close',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-06.webp`,
    alt: 'A handwritten Tamil poem photographed on a notebook page.',
    caption: 'A thought in handwriting',
  },
  {
    src: `${import.meta.env.BASE_URL}media/memory-07.webp`,
    alt: 'A final page of handwritten Tamil poetry.',
    caption: 'The last lines',
  },
]

export const memoryVideo = {
  sources: [
    { src: `${import.meta.env.BASE_URL}media/noor-moment.mp4`, type: 'video/mp4' },
    { src: `${import.meta.env.BASE_URL}media/noor-moment.webm`, type: 'video/webm' },
  ],
  alt: 'A personal video shared with permission.',
  caption: 'A moving memory',
}

export const neverSaidGallery = [
  {
    src: `${import.meta.env.BASE_URL}media/never-said-01.webp`,
    alt: 'A last-quarter moon phase graphic with lunar details.',
    caption: 'Under a changing moon',
  },
  ...Array.from({ length: 14 }, (_, index) => {
    const number = String(index + 1).padStart(2, '0')
    return {
      src: `${import.meta.env.BASE_URL}media/never-said-${String(index + 2).padStart(2, '0')}.webp`,
      alt: `A personal message screenshot, shared with consent, part ${number}.`,
      caption: `Conversation fragment · ${number}`,
    }
  }),
]

