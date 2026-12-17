/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/khushi.jpg';
import stamp from '../assets/love.png';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Khushi',
  shortName: 'Khushi',
  birthday: '18 December',
  birthdayMonth: 12,
  birthdayDay: 18,
  photo: portrait,
  photoAlt: 'A portrait of Khushi',
};

export const sender = {
  name: 'Siddharth',
  signature: 'Your Best Friend, Siddharth',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Siddharth',
  date: '18 · 12 · 2026',
  greeting: `Hey ${person.name},`,
  paragraphs: [
    'Happy birthday! I hope this little note finds you smiling in that way that makes every room feel brighter.',
    'Thank you for being the kindest, funniest, most dependable best friend anyone could ask for. You turn ordinary days into stories worth keeping.',
    'May this year bring you good health, loud laughter, big wins, and every little thing you have been wishing for.',
  ],
  closing: 'Always cheering for you,',
  signature: 'Siddharth',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A birthday note for my best friend... 💌',
  heading: 'To My Best Friend!',
  paragraphs: [
    `Happy Birthday, ${person.name}! 🎉`,
    'From the day we became friends, you have been one of the best things to happen to my days. You bring warmth, honesty, and the best kind of energy into every conversation, and life is genuinely better with a friend like you around.',
    'On your birthday, I just want you to know how grateful I am for our friendship. Through every busy week, every laugh, and every new chapter ahead, I will always be in your corner — cheering you on, having your back, and reminding you how capable you are.',
    'Here’s to another year of inside jokes, great memories, and watching you achieve everything you set your mind to. Happy Birthday, bestie!',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  `Happy birthday, ${person.name}! I hope your year is full of laughter and everything you love.`,
  '“Some people make the world feel warmer just by being in it. You’re one of them.”',
  'Thank you for always listening, cheering me on, and keeping it real.',
  '“The best memories are made of little moments, big laughs, and people who feel like home.”',
  'Here’s to more laughs, little adventures, and memories together!',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'A little daydream',
    date: 'Bestie memories',
    caption: 'A bright little moment, saved just for you.',
    image: '/a-little-daydream.webp',
    imageAlt: 'Khushi posing in her blue and green outfit',
    imageFit: 'contain',
  },
  {
    title: 'Birthday sparkle',
    date: 'A moment to keep',
    caption: 'All dressed up and bringing a little extra sparkle.',
    image: '/birthday-sparkle.webp',
    imageAlt: 'Khushi smiling in a red traditional outfit',
    imageFit: 'contain',
  },
  {
    title: 'The first hello',
    date: 'Where it all began',
    caption: 'A simple hello that turned into one of the best friendships I could ask for.',
    image: person.photo,
    imageAlt: person.photoAlt,
    imageFit: 'cover',
  },
  {
    title: 'Bestie energy',
    date: 'Dynamic duo',
    caption: 'Two goofy friends, endless jokes, and always having each other’s back.',
    image: '/stickers/cat-hugging.webp',
    imageAlt: 'Two kittens hugging',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A little bouquet for the friend who always brings good vibes everywhere.',
    image: '/flower-for-you.webp',
    imageAlt: 'A white plumeria flower with a yellow center held in a hand',
    imageFit: 'cover',
    imagePosition: 'center 58%',
  },
  {
    title: 'Your main-character era',
    date: 'Happy Birthday',
    caption: 'Glasses on, peace sign up, absolutely unstoppable. Go crush this year!',
    image: '/main-character-close.jpg',
    imageAlt: 'Khushi wearing a teal and yellow traditional outfit',
    imageFit: 'cover',
    imagePosition: 'center top',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It shows up before you even say a word — and instantly lifts the mood.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, and completely contagious. Guaranteed to make everyone else laugh too.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, and handle challenges with so much grace.',
  },
  {
    front: 'Your vibe',
    back: 'Hanging out or talking with you is always easy, fun, and drama-free.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about your goals is proof that big things are ahead for you.',
  },
];

export const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who cheer for you loudly and appreciate you just as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as wonderful as the positive energy you bring to others.',
  'More laughter than your ribs can handle, and great friends always in your corner.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  intro:
    'Some friendships are made of the best moments. Here is a little collection of memories, milestones, wishes, and stickers to celebrate you.',
  footer: 'Made by Siddharth for a great friend, with a little bit of code and far too many stickers.',
};
