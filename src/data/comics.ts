import { Comic, Chapter, Promotion } from '../types';

export const GENRES = [
  'Action',
  'Fantasy',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Comedy',
  'Drama',
  'Slice of Life',
  'Adventure',
  'Superhero',
  'Historical',
  'Mystery',
  'Sports',
  'Isekai',
  'Supernatural'
];

// Helper to generate cover images based on genre/keywords
const getCoverUrl = (id: number) => {
  const images = [
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop', // Anime girl drawing
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop', // Anime figure/neon
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop', // Fantasy night
    'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop', // Cyberpunk neon
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop', // Mystic portal
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop', // Sword fantasy
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop', // Abstract purple/pink
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop', // Glassmorphism gradient
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop', // Liquid art cyan
    'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=600&auto=format&fit=crop', // Pastel gradients
  ];
  return images[id % images.length];
};

const getBannerUrl = (id: number) => {
  const images = [
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1200&auto=format&fit=crop', // Colorful gradient
    'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=1200&auto=format&fit=crop', // Neon starry night
    'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop', // Dark minimalist mesh
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop', // Fluid shapes
    'https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=1200&auto=format&fit=crop', // Aurora borealis style
  ];
  return images[id % images.length];
};

const baseComicsInfo = [
  {
    title: "Shadow Monarch's Wrath",
    author: "Chugong",
    artist: "DUBU (Redice Studio)",
    genres: ["Action", "Fantasy", "Adventure"],
    description: "In a world where hunters must battle deadly monsters to protect mankind, Sung Jinwoo, the weakest hunter of all mankind, finds himself in a struggle for survival in a double dungeon. Obtaining a mysterious system, he gains the ability to level up infinitely.",
    status: "Completed",
  },
  {
    title: "Love in the Pixel World",
    author: "Natsumi",
    artist: "Kenji",
    genres: ["Romance", "Slice of Life", "Comedy"],
    description: "A professional gamer and an ordinary office worker cross paths in an online RPG. When they decide to meet up in real life, they discover that their virtual chemistry is put to the test in the chaotic modern world.",
    status: "Ongoing",
  },
  {
    title: "Chronicles of the Star Voyager",
    author: "Isaac Asimov Jr.",
    artist: "Satoshi",
    genres: ["Sci-Fi", "Adventure", "Supernatural"],
    description: "Embark on an epic space adventure across unknown galaxies. Commander Leo and his crew search for the mythical Planet Zero, which is said to contain the secrets of the cosmos and the key to saving a dying Earth.",
    status: "Ongoing",
  },
  {
    title: "The Silent Witness",
    author: "Arthur Conan",
    artist: "Hyun",
    genres: ["Thriller", "Mystery", "Drama"],
    description: "Detective Min-seo is assigned to a high-profile murder case with no leads. The only witness is a mute teenager who communicates solely through drawings that depict future events.",
    status: "Ongoing",
  },
  {
    title: "Guild of the Lazy Mage",
    author: "Taro",
    artist: "Yuki",
    genres: ["Fantasy", "Comedy", "Isekai"],
    description: "Reincarnated into a high-fantasy world, all Arthur wants is to sleep all day. However, his accidental overpowered magic keeps attracting legendary beasts, annoying rivals, and the grand guild masters who want him to lead them.",
    status: "Ongoing",
  },
  {
    title: "Reincarnated as a Dragon Egg",
    author: "Nekoko",
    artist: "NAKANO",
    genres: ["Isekai", "Fantasy", "Adventure"],
    description: "Waking up in a dense forest, our protagonist finds himself reborn as a beast egg. To survive, he must gain experience, evolve into legendary dragon forms, and avoid being eaten by giant slimes.",
    status: "Ongoing",
  },
  {
    title: "Under the Neon Rain",
    author: "Gibson",
    artist: "Kusanagi",
    genres: ["Sci-Fi", "Thriller", "Action"],
    description: "In the cybernetic sprawl of Neo-Seoul, a runner named Jax uncovers a conspiracy that goes all the way to the cyber-enhanced senate. Armed with a prototype energy blade, he runs from the megacorp hunters.",
    status: "Completed",
  },
  {
    title: "My Roommate is a Goblin",
    author: "Ji-woo",
    artist: "Eun-ji",
    genres: ["Supernatural", "Romance", "Comedy"],
    description: "A college student rents a surprisingly cheap apartment, only to find out she has to share it with a 900-year-old goblin who lost his magic sword. House rules: no using magic in the living room!",
    status: "Ongoing",
  },
  {
    title: "The Last Swordsman of Edo",
    author: "Kazuo",
    artist: "Hiroshi",
    genres: ["Historical", "Action", "Drama"],
    description: "At the dawn of the Meiji Restoration, an aging samurai refuses to lay down his sword. He wanders the countryside, protecting the weak from bandits while grappling with a rapidly modernizing world.",
    status: "Completed",
  },
  {
    title: "Leveling Up the Cooking Skill",
    author: "Gourmet Guy",
    artist: "Aimi",
    genres: ["Slice of Life", "Comedy", "Fantasy"],
    description: "In a world of dungeon crawling and beast hunting, Silas decides to ignore the hero's path and open a tavern instead. Utilizing dungeon drops, he creates the most delicious, stat-boosting meals in the realm.",
    status: "Ongoing",
  },
  {
    title: "Dribble to Glory",
    author: "Jordan",
    artist: "Takeshi",
    genres: ["Sports", "Drama"],
    description: "Ryu has always been benched due to his height. When a new coach arrives with radical training ideas, Ryu is forced to reinvent his game style and lead his underdog high school team to the national tournament.",
    status: "Ongoing",
  },
  {
    title: "Echoes of the Forgotten Kingdom",
    author: "Brandon",
    artist: "Yoon",
    genres: ["Fantasy", "Mystery", "Adventure"],
    description: "An archaeologist unearths a crown that shows him visions of an ancient empire's downfall. He must trace the ruins across dangerous territories to prevent history from repeating itself.",
    status: "Ongoing",
  },
  {
    title: "Heartbeats on the Court",
    author: "Haru",
    artist: "Sora",
    genres: ["Romance", "Sports"],
    description: "The star tennis player of Seirin Academy falls for the quiet team manager. Will they manage to serve their feelings right amidst rigorous training schedules and intense tournaments?",
    status: "Ongoing",
  },
  {
    title: "Code Name: Aegis",
    author: "Stan",
    artist: "Lee",
    genres: ["Superhero", "Sci-Fi", "Action"],
    description: "After a genetic experiment gone wrong, a young high schooler is gifted with shield-generating abilities. Recruited by an elite underground unit, she defends the city from alien incursions.",
    status: "Ongoing",
  },
  {
    title: "Whispers from the Abyss",
    author: "Lovecraftian",
    artist: "Gyo",
    genres: ["Supernatural", "Thriller", "Mystery"],
    description: "A small coastal town is plagued by recurring nightmares. A local lighthouse keeper and a visiting journalist team up to uncover the ancient aquatic entity waking beneath the deep ocean trenches.",
    status: "Completed",
  },
  {
    title: "High School Sorcerer",
    author: "Akutami",
    artist: "Gege",
    genres: ["Supernatural", "Action", "Slice of Life"],
    description: "Takeru tries to live a normal high school life, but his ability to see curses makes it impossible. When a curse attacks his classroom, he must reveal his identity as a registered sorcerer.",
    status: "Ongoing",
  },
  {
    title: "The Alchemist's Secret",
    author: "Nicolas",
    artist: "Flamel",
    genres: ["Fantasy", "Mystery"],
    description: "A young apprentice discovers a recipe book belonging to the legendary alchemist Flamel. As she recreates the mysterious potions, she attracts the attention of a secret dark society.",
    status: "Ongoing",
  },
  {
    title: "Cyberpunk Syndicate",
    author: "William",
    artist: "Gibson",
    genres: ["Sci-Fi", "Action", "Thriller"],
    description: "Hackers, cyber-mercenaries, and corrupt corporations clash in the slums of Night City. Follow a crew of netrunners attempting the biggest bank heist in cyber history.",
    status: "Ongoing",
  },
  {
    title: "Sweet Autumn Coffee",
    author: "Yuri",
    artist: "Miyoko",
    genres: ["Romance", "Slice of Life"],
    description: "A cozy coffee shop becomes the sanctuary for a stressed novelist and an aspiring musician. Over cups of hot lattes and autumn leaves, they find warmth in each other's company.",
    status: "Completed",
  },
  {
    title: "Tomb Raider's Legacy",
    author: "Lara",
    artist: "Croft",
    genres: ["Adventure", "Action", "Fantasy"],
    description: "An adventurer searcher of lost relics is hired to find the Eye of Horus. She faces deadly traps, rival tomb raiders, and ancient mythological beasts brought back to life.",
    status: "Ongoing",
  },
  {
    title: "The Villainess Wants to Chill",
    author: "Otome Queen",
    artist: "Rin",
    genres: ["Isekai", "Romance", "Comedy"],
    description: "Reincarnated as the villainess of an otome game, Charlotte knows she is destined for exile. She decides to run away early and start a peaceful tea house in the countryside, but the male leads won't leave her alone!",
    status: "Ongoing",
  },
  {
    title: "Shattered Realms",
    author: "Sanderson",
    artist: "Min-kyu",
    genres: ["Fantasy", "Action", "Superhero"],
    description: "When the sky shattered, magic leaked into the world, granting people god-like shards. A war breaks out between shard-bearers, and a young blacksmith must forge a weapon to bind the world back together.",
    status: "Ongoing",
  },
  {
    title: "Apotheosis of the Gamer",
    author: "Zhu",
    artist: "Han",
    genres: ["Isekai", "Sci-Fi", "Action"],
    description: "A veteran esports athlete is summoned into a cyber-magic world where battles are decided via cards and strategy games. He uses his years of gaming experience to climb the ladder of gods.",
    status: "Ongoing",
  },
  {
    title: "Behind the Mask",
    author: "Park",
    artist: "Ji-min",
    genres: ["Drama", "Thriller", "Mystery"],
    description: "A popular idol lives a double life as a vigilante solving underground crimes. When a copycat murderer starts targeting her idol colleagues, she must find the culprit before her mask is pulled off.",
    status: "Ongoing",
  },
  {
    title: "Legend of the Seven Seas",
    author: "Oda",
    artist: "Eiichiro",
    genres: ["Adventure", "Action", "Fantasy"],
    description: "Captain Redbeard sets sail to find the Fountain of Youth. Accompanied by a pirate crew of unique outcasts, they sail across uncharted waters inhabited by sea monsters and marine cruisers.",
    status: "Ongoing",
  },
  {
    title: "The Emperor's Double",
    author: "Hwang",
    artist: "Soo-jin",
    genres: ["Historical", "Drama", "Romance"],
    description: "A street performer who looks exactly like the ailing Emperor is forced to sit on the throne to prevent a civil war. He must fool the court, the empress, and survive constant assassination attempts.",
    status: "Completed",
  },
  {
    title: "Coded Hearts",
    author: "Ada",
    artist: "Lovelace",
    genres: ["Romance", "Sci-Fi"],
    description: "An AI programmer falls in love with the digital consciousness she created. When the company decides to wipe the server, she fights to download him into an experimental android body.",
    status: "Ongoing",
  },
  {
    title: "Curse of the Bloodline",
    author: "Dracula Jr.",
    artist: "Vamp",
    genres: ["Supernatural", "Action", "Drama"],
    description: "A descendant of vampire hunters discovers that he has vampire blood running through his veins. He must master his dark powers to fight the vampire syndicate that slaughtered his clan.",
    status: "Ongoing",
  },
  {
    title: "Rhythms of Youth",
    author: "Kwon",
    artist: "Min-ji",
    genres: ["Drama", "Slice of Life", "Sports"],
    description: "Four high school girls form a rock band to win the national competition before their graduation. Together they navigate exams, family expectations, friendship, and stage fright.",
    status: "Completed",
  },
  {
    title: "Void Walker",
    author: "Stephen",
    artist: "Hawking Jr.",
    genres: ["Sci-Fi", "Superhero", "Action"],
    description: "Born with the ability to step through dimensions of pure vacuum, Leo becomes the universe's only cosmic courier. When he accidentally steals a warp core from an alien empire, he becomes the most wanted man in the galaxy.",
    status: "Ongoing",
  }
];

// Generate 30 comics with 18-22 chapters each to get over 500+ chapters total.
export const COMICS: Comic[] = baseComicsInfo.map((base, idx) => {
  const id = `comic-${idx + 1}`;
  const totalChapters = 18 + (idx % 5); // 18, 19, 20, 21, 22 chapters
  const rating = Number((4.0 + (idx % 11) * 0.1).toFixed(1)); // 4.0 - 5.0 rating
  const views = 15000 + (idx * 45293) % 900000;
  const releaseDate = `2026-05-${(idx % 28) + 1}`;
  
  // Chapter list generation
  const chapters: Chapter[] = [];
  const chapterTitles = [
    "The Beginning of the End",
    "A New Challenger",
    "Unexpected Alliance",
    "Into the Danger Zone",
    "Unleashing Hidden Power",
    "The Turning Point",
    "Shadows of the Past",
    "Breaking Point",
    "The Ultimate Test",
    "Betrayal in the Dark",
    "Rising from the Ashes",
    "A Temporary Peace",
    "The Final Showdown",
    "New Horizons",
    "Unveiled Secrets",
    "The Storm Gathers",
    "Heart to Heart",
    "The Gatekeeper",
    "A Promise Kept",
    "Infinite Possibilities",
    "The Journey Continues",
    "Epilogue: A Bright Future"
  ];

  for (let ch = 1; ch <= totalChapters; ch++) {
    // Generate mock comic panels using beautiful picsum seeds
    const pages: string[] = [];
    const pageCount = 6 + (ch % 4); // 6-9 pages per chapter
    for (let p = 0; p < pageCount; p++) {
      pages.push(`https://picsum.photos/seed/${id}-ch-${ch}-p-${p}/800/1200`);
    }

    chapters.push({
      id: `${id}-ch-${ch}`,
      comicId: id,
      title: chapterTitles[(ch - 1) % chapterTitles.length],
      chapterNumber: ch,
      releaseDate: `2026-06-${String(Math.max(1, 30 - ch)).padStart(2, '0')}`,
      pages,
    });
  }

  // Comic preview pages (first 5 panels)
  const defaultPages = Array.from({ length: 6 }).map((_, p) => `https://picsum.photos/seed/${id}-preview-p-${p}/800/1200`);

  return {
    id,
    title: base.title,
    author: base.author,
    artist: base.artist,
    description: base.description,
    genres: base.genres,
    rating,
    views,
    totalChapters,
    status: base.status as 'Ongoing' | 'Completed',
    coverImage: getCoverUrl(idx),
    bannerImage: getBannerUrl(idx),
    chapters: chapters.reverse(), // Show newest first in chapter list
    pages: defaultPages,
    releaseDate,
    isPopular: idx % 3 === 0,
    isTrending: idx % 4 === 1,
    isNewRelease: idx % 5 === 2,
  };
});

// Generate 10 banner promotions referencing some of the generated comics
export const PROMOTIONS: Promotion[] = [
  {
    id: "promo-1",
    comicId: "comic-1",
    title: "Shadow Monarch's Wrath",
    description: "The legendary webtoon is back! Experience Sung Jinwoo's infinite leveling up in beautiful dark fantasy.",
    bannerImage: getBannerUrl(1),
    accentColor: "#7C3AED", // Purple
  },
  {
    id: "promo-2",
    comicId: "comic-2",
    title: "Love in the Pixel World",
    description: "Can a gaming romance survive the absolute chaos of the real world? Read the hit romantic comedy!",
    bannerImage: getBannerUrl(2),
    accentColor: "#F43F5E", // Rose/Accent
  },
  {
    id: "promo-3",
    comicId: "comic-7",
    title: "Under the Neon Rain",
    description: "Unravel the dark secrets of Neo-Seoul in this high-octane cyberpunk sci-fi thriller.",
    bannerImage: getBannerUrl(3),
    accentColor: "#06B6D4", // Cyan
  },
  {
    id: "promo-4",
    comicId: "comic-5",
    title: "Guild of the Lazy Mage",
    description: "His magic is god-tier, but his laziness is cosmic. Read the funniest fantasy isekai this week!",
    bannerImage: getBannerUrl(4),
    accentColor: "#10B981", // Emerald
  },
  {
    id: "promo-5",
    comicId: "comic-11",
    title: "Dribble to Glory",
    description: "Height doesn't define height. Watch Ryu dominate the basketball court in this intense sports drama.",
    bannerImage: getBannerUrl(0),
    accentColor: "#F59E0B", // Amber
  },
  {
    id: "promo-6",
    comicId: "comic-15",
    title: "Whispers from the Abyss",
    description: "Something is waking up beneath the lighthouse... Read the psychological thriller of the summer.",
    bannerImage: getBannerUrl(1),
    accentColor: "#64748B", // Slate
  },
  {
    id: "promo-7",
    comicId: "comic-16",
    title: "High School Sorcerer",
    description: "Supernatural battles and midterm exams—just another day in the life of a secret sorcerer.",
    bannerImage: getBannerUrl(2),
    accentColor: "#7C3AED", // Purple
  },
  {
    id: "promo-8",
    comicId: "comic-21",
    title: "The Villainess Wants to Chill",
    description: "Charlotte escaped her doom and opened a tea house. Why are all the princes visiting?!",
    bannerImage: getBannerUrl(3),
    accentColor: "#EC4899", // Pink
  },
  {
    id: "promo-9",
    comicId: "comic-23",
    title: "Apotheosis of the Gamer",
    description: "Summoned to a deck-building realm of gods, can an esports pro become the ultimate champion?",
    bannerImage: getBannerUrl(4),
    accentColor: "#3B82F6", // Blue
  },
  {
    id: "promo-10",
    comicId: "comic-30",
    title: "Void Walker",
    description: "dimension-hopping cosmic courier steals the wrong power core. Explore the galaxy's edge!",
    bannerImage: getBannerUrl(0),
    accentColor: "#06B6D4", // Cyan
  }
];

// Helper to count total generated chapters to verify requirements
export const totalChapterCount = COMICS.reduce((sum, c) => sum + c.chapters.length, 0);
console.log(`Total programmatically generated chapters: ${totalChapterCount}`);
