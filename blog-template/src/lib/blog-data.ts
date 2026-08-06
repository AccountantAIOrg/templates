export type Author = {
  id: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
};

export type Category = {
  slug: string;
  name: string;
  tone: 1 | 2 | 3 | 4 | 5;
  count: number;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  views: number;
  comments: number;
  tags: string[];
  content: Block[];
};

export const authors: Author[] = [
  {
    id: "john-doe",
    name: "John Doe",
    avatar: "/assets/imgs/template/author/author-16.png",
    role: "Editor in Chief",
    bio: "Step into a space where thoughts bloom, stories breathe, and imagination roams free. Here, I write not just to share—but to connect, to wander, and to wonder.",
  },
  {
    id: "evara-rose",
    name: "Evara Rose",
    avatar: "/assets/imgs/template/author/author-4.png",
    role: "Fashion & Culture Writer",
    bio: "Covering the intersection of fashion, culture, and urban life with a fresh perspective every week.",
  },
  {
    id: "jane-smith",
    name: "Jane Smith",
    avatar: "/assets/imgs/template/author/author-6.png",
    role: "Technology Journalist",
    bio: "Exploring how artificial intelligence is reshaping the way we work, live, and connect.",
  },
  {
    id: "mike-johnson",
    name: "Mike Johnson",
    avatar: "/assets/imgs/template/author/author-7.png",
    role: "Health & Wellness Editor",
    bio: "Digging into the latest approaches to mental and physical wellness that are gaining popularity worldwide.",
  },
  {
    id: "sarah-wilson",
    name: "Sarah Wilson",
    avatar: "/assets/imgs/template/author/author-8.png",
    role: "Travel Correspondent",
    bio: "How travelers are making conscious choices to protect the environment while exploring new destinations.",
  },
  {
    id: "alex-carter",
    name: "Alex Carter",
    avatar: "/assets/imgs/template/author/author-20.png",
    role: "Science Reporter",
    bio: "Making complex science accessible through clear, thoughtful storytelling.",
  },
];

export const categories: Category[] = [
  { slug: "lifestyle", name: "Lifestyle", tone: 1, count: 84 },
  { slug: "culture", name: "Culture", tone: 2, count: 52 },
  { slug: "education", name: "Education", tone: 3, count: 37 },
  { slug: "technology", name: "Technology", tone: 4, count: 96 },
  { slug: "health", name: "Health", tone: 5, count: 41 },
  { slug: "travel", name: "Travel", tone: 2, count: 29 },
  { slug: "science", name: "Science", tone: 4, count: 58 },
  { slug: "business", name: "Business", tone: 3, count: 44 },
  { slug: "gaming", name: "Gaming", tone: 5, count: 33 },
  { slug: "environment", name: "Environment", tone: 1, count: 27 },
  { slug: "beauty", name: "Beauty", tone: 5, count: 22 },
  { slug: "art", name: "Art", tone: 2, count: 63 },
  { slug: "fashion", name: "Fashion", tone: 3, count: 71 },
  { slug: "design", name: "Design", tone: 1, count: 39 },
  { slug: "innovation", name: "Innovation", tone: 4, count: 48 },
  { slug: "food", name: "Food", tone: 5, count: 55 },
];

export const categoryBySlug = (slug: string): Category =>
  categories.find((c) => c.slug === slug) ?? categories[0];

export const authorById = (id: string): Author =>
  authors.find((a) => a.id === id) ?? authors[0];

const img = (path: string) => `/assets/imgs/${path}`;

export const posts: Post[] = [
  {
    slug: "the-future-of-work",
    title: "The Future of Work: Remote, AI-Driven, and Flexible",
    excerpt:
      "Once dismissed as counterculture, urban fashion has climbed its way from city sidewalks to the catwalks of major fashion capitals. The way we work is being rewritten.",
    category: "lifestyle",
    author: "john-doe",
    date: "2026-07-25",
    readTime: "6 mins read",
    image: img("page/bg-home1-sec9-1.png"),
    views: 98,
    comments: 162,
    tags: ["work", "remote", "ai", "future"],
    content: [
      {
        type: "p",
        text: "The pandemic forced the largest work-from-home experiment in human history. What began as a temporary measure has quietly become the foundation of a new working culture—one defined by flexibility, distributed teams, and a growing reliance on intelligent software that handles the busywork.",
      },
      {
        type: "h2",
        text: "Remote is now a default, not a perk",
      },
      {
        type: "p",
        text: "Companies that once insisted on physical presence now compete for talent using remote policies as a headline benefit. Hybrid schedules have replaced rigid 9-to-5 routines, and the nine cities that previously dominated the talent market have given way to a genuinely global pool of candidates.",
      },
      {
        type: "quote",
        text: "The office isn't disappearing—it's being redesigned around moments that actually require presence: workshops, reviews, and human connection.",
        cite: "The Future of Work Report, 2026",
      },
      {
        type: "h2",
        text: "AI as the quiet co-worker",
      },
      {
        type: "p",
        text: "Artificial intelligence has moved from pilot projects into the daily flow of work. Drafting, scheduling, summarising, and even early-stage creative work are increasingly assisted by models that learn your context. The most productive teams treat AI as an amplifier rather than a replacement.",
      },
      {
        type: "list",
        items: [
          "Automate repetitive documentation and data entry",
          "Use AI assistants for first-pass research and summaries",
          "Keep humans in the loop for judgment and creative direction",
        ],
      },
      {
        type: "h2",
        text: "Flexibility is the new loyalty",
      },
      {
        type: "p",
        text: "Retention now depends less on salary alone and more on how much control employees have over their time. Four-day weeks, async-first communication, and output-based reviews are becoming mainstream—and the organisations embracing them are the ones holding onto their best people.",
      },
    ],
  },
  {
    slug: "ai-revolution",
    title: "AI Revolution: Transforming Industries Worldwide",
    excerpt:
      "Artificial intelligence is reshaping how we work, live, and interact with technology in unprecedented ways.",
    category: "technology",
    author: "jane-smith",
    date: "2026-07-26",
    readTime: "6 mins read",
    image: img("page/img-71.png"),
    views: 112,
    comments: 87,
    tags: ["ai", "technology", "innovation", "machine-learning"],
    content: [
      {
        type: "p",
        text: "Artificial intelligence has stopped being a laboratory curiosity. It is now embedded in the tools we use every day, from search engines that understand intent to assistants that draft entire documents in seconds.",
      },
      {
        type: "h2",
        text: "Industries being rewritten",
      },
      {
        type: "p",
        text: "Healthcare, finance, logistics, and media have all felt the shift. Diagnostics are aided by models trained on millions of scans, fraud detection runs in real time, and supply chains are optimised continuously by systems that adapt faster than any human planner.",
      },
      {
        type: "quote",
        text: "The organisations that win in the AI era will be the ones that pair machine intelligence with human judgment.",
        cite: "Jane Smith",
      },
      {
        type: "h2",
        text: "What it means for workers",
      },
      {
        type: "p",
        text: "The conversation has moved from 'will AI take my job' to 'how will AI change my job'. Routine work is being automated, while roles that require creativity, empathy, and complex decision-making are becoming more valuable than ever.",
      },
    ],
  },
  {
    slug: "wellness-trends",
    title: "Wellness Trends: Mindful Living in Modern Times",
    excerpt:
      "Discover the latest approaches to mental and physical wellness that are gaining popularity worldwide.",
    category: "health",
    author: "mike-johnson",
    date: "2026-07-27",
    readTime: "6 mins read",
    image: img("page/img-26.png"),
    views: 76,
    comments: 54,
    tags: ["health", "wellness", "mindfulness", "mental-health"],
    content: [
      {
        type: "p",
        text: "Wellness is no longer a niche interest. From breathwork to digital detoxes, people are investing time and money into feeling better—not just looking better.",
      },
      {
        type: "h2",
        text: "The rise of mindful living",
      },
      {
        type: "p",
        text: "Mindfulness has moved beyond meditation cushions and into daily routines. Apps guide short breathing exercises, workplaces schedule focus blocks, and communities gather for silent retreats in growing numbers.",
      },
      {
        type: "quote",
        text: "Wellness is the active pursuit of habits that keep you functioning at your best.",
        cite: "Mike Johnson",
      },
      {
        type: "h2",
        text: "Physical health meets mental health",
      },
      {
        type: "p",
        text: "The biggest shift is integration. Sleep tracking, movement goals, and mood logging now live on the same dashboard, reflecting a growing understanding that the body and mind are one system.",
      },
    ],
  },
  {
    slug: "sustainable-tourism",
    title: "Sustainable Tourism: Exploring the World Responsibly",
    excerpt:
      "How travelers are making conscious choices to protect the environment while exploring new destinations.",
    category: "travel",
    author: "sarah-wilson",
    date: "2026-07-28",
    readTime: "6 mins read",
    image: img("page/img-27.png"),
    views: 64,
    comments: 41,
    tags: ["travel", "sustainability", "environment", "tourism"],
    content: [
      {
        type: "p",
        text: "Travel is rebounding, but it is rebounding differently. A growing number of travellers are choosing destinations, operators, and itineraries that prioritise the places they visit.",
      },
      {
        type: "h2",
        text: "Travel that gives back",
      },
      {
        type: "p",
        text: "Community-based tourism is flourishing. Travellers stay in locally owned lodgings, eat at family-run restaurants, and fund conservation projects through their visits. The result is a model where tourism protects rather than consumes.",
      },
      {
        type: "quote",
        text: "The most beautiful destinations deserve visitors who leave them exactly as they found them—or better.",
        cite: "Sarah Wilson",
      },
      {
        type: "list",
        items: [
          "Choose slow travel over fly-and-dash itineraries",
          "Support local guides and family-owned businesses",
          "Offset your flights or choose rail where possible",
        ],
      },
    ],
  },
  {
    slug: "street-to-runway",
    title: "From Street to Runway: How Urban Fashion is Redefining Style",
    excerpt:
      "Once dismissed as counterculture, urban fashion has climbed its way from city sidewalks to the catwalks of major fashion capitals.",
    category: "fashion",
    author: "evara-rose",
    date: "2026-06-13",
    readTime: "7 mins read",
    image: img("page/img-71.png"),
    views: 98,
    comments: 162,
    tags: ["fashion", "streetwear", "design", "culture"],
    content: [
      {
        type: "p",
        text: "What began on the sidewalks of New York, Tokyo, and London has become the defining language of contemporary fashion. Streetwear's oversized silhouettes, bold logos, and premium street materials now share runways with haute couture.",
      },
      {
        type: "h2",
        text: "From subculture to mainstream",
      },
      {
        type: "p",
        text: "The transition was gradual and then sudden. Skate culture influenced tailoring, hip-hop influenced luxury, and sneaker collaborations became the most anticipated drops of the fashion calendar.",
      },
      {
        type: "quote",
        text: "Fashion is the armour for everyday living; streetwear is the armour for the city.",
        cite: "Evara Rose",
      },
      {
        type: "p",
        text: "Today the boundaries have dissolved. Designers trained in traditional ateliers borrow from the streets, and street brands hire couture craftspeople. The result is a hybrid style that reflects the messy, layered reality of modern city life.",
      },
    ],
  },
  {
    slug: "plant-based-living",
    title: "Plant-Based Living: Trends, Recipes, and Real Talk",
    excerpt: "Plant-based eating has moved from fringe to fixture. Here's what's driving the shift.",
    category: "culture",
    author: "alex-carter",
    date: "2026-06-10",
    readTime: "5 mins read",
    image: img("page/img-26.png"),
    views: 54,
    comments: 38,
    tags: ["food", "plant-based", "recipes", "health"],
    content: [
      {
        type: "p",
        text: "Plant-based eating is no longer the preserve of the committed few. Supermarkets have dedicated aisles, restaurants label their menus, and the technology making plant protein taste right has improved dramatically.",
      },
      {
        type: "h2",
        text: "Better taste, better options",
      },
      {
        type: "p",
        text: "The food industry has spent billions engineering texture, colour, and flavour. The payoff is a category of products that appeal not just to vegans, but to curious omnivores looking to cut back.",
      },
      {
        type: "list",
        items: [
          "Start with one meat-free day a week",
          "Lean on legumes, grains, and seasonal vegetables",
          "Read labels for protein and micronutrient balance",
        ],
      },
    ],
  },
  {
    slug: "ten-tech-innovations",
    title: "10 Tech Innovations That Will Shape the Next Decade",
    excerpt: "From edge AI to solid-state batteries, the next ten years will move fast. Here's what to watch.",
    category: "technology",
    author: "jane-smith",
    date: "2026-06-05",
    readTime: "8 mins read",
    image: img("page/img-27.png"),
    views: 141,
    comments: 96,
    tags: ["technology", "innovation", "future", "ai"],
    content: [
      {
        type: "p",
        text: "The pace of technological change shows no sign of slowing. Ten developments stand out as likely to define the coming decade across industries and everyday life.",
      },
      {
        type: "h2",
        text: "The list",
      },
      {
        type: "list",
        items: [
          "Edge AI running models on-device without the cloud",
          "Solid-state batteries with dramatically faster charging",
          "Generative media integrated into daily tools",
          "Autonomous logistics reaching city streets",
          "Spatial computing making 3D interfaces mainstream",
        ],
      },
      {
        type: "p",
        text: "Not all of these will land on schedule, but the direction is clear: computing will be faster, more personal, and more embedded in the physical world.",
      },
    ],
  },
  {
    slug: "gallery-to-garment",
    title: "Gallery to Garment: Art Meets Design",
    excerpt:
      "When brushstrokes inspire hemlines and canvases shape silhouettes, the result is a striking fusion of visual art and fashion design.",
    category: "fashion",
    author: "evara-rose",
    date: "2026-07-18",
    readTime: "6 mins read",
    image: img("page/img-56.png"),
    views: 88,
    comments: 57,
    tags: ["fashion", "art", "design"],
    content: [
      {
        type: "p",
        text: "Museums and ateliers have always had a quiet dialogue. Recently that dialogue has become a full collaboration, with artists lending their imagery to garments and designers commissioning original works for their collections.",
      },
      {
        type: "h2",
        text: "Wearable canvases",
      },
      {
        type: "p",
        text: "Limited-run pieces that reproduce artwork on fabric blur the line between commerce and curation. Buyers aren't just acquiring clothing; they're wearing a piece of visual culture.",
      },
      {
        type: "quote",
        text: "Fashion is the gallery wall you can take home.",
        cite: "Evara Rose",
      },
    ],
  },
  {
    slug: "sustainable-eating",
    title: "Sustainable Eating in a Climate-Conscious World",
    excerpt:
      "As climate concerns grow, our plates are becoming powerful tools for change—centered on plant-based choices, local sourcing, and reducing food waste.",
    category: "food",
    author: "alex-carter",
    date: "2026-07-16",
    readTime: "6 mins read",
    image: img("page/img-7.png"),
    views: 72,
    comments: 49,
    tags: ["food", "sustainability", "climate", "local"],
    content: [
      {
        type: "p",
        text: "Every meal is a vote. Choices about what we eat ripple outward through the food system, shaping land use, water consumption, and emissions.",
      },
      {
        type: "h2",
        text: "Small changes, big impact",
      },
      {
        type: "list",
        items: [
          "Shop seasonally and from local producers",
          "Plan meals to minimise food waste",
          "Choose plant-forward dishes more often",
        ],
      },
      {
        type: "p",
        text: "None of these require perfection. A gradual shift in habits, multiplied across millions of kitchens, is one of the most powerful climate actions available to individuals.",
      },
    ],
  },
  {
    slug: "art-of-slowing-down",
    title: "Embracing the Art of Slowing Down in a Fast-Paced World",
    excerpt:
      "Once dismissed as counterculture, the slow-living movement has climbed from quiet corners to mainstream culture.",
    category: "lifestyle",
    author: "john-doe",
    date: "2026-07-14",
    readTime: "5 mins read",
    image: img("page/img-83.png"),
    views: 65,
    comments: 43,
    tags: ["lifestyle", "slow-living", "mindfulness"],
    content: [
      {
        type: "p",
        text: "Slowness, once a byword for inefficiency, has been reclaimed. The slow-living movement argues that attention is the most valuable resource we have—and that we spend it too cheaply.",
      },
      {
        type: "h2",
        text: "Attention as currency",
      },
      {
        type: "p",
        text: "Reading a full book, cooking from scratch, walking without a destination—these acts are quietly radical in an economy built on speed. They restore the capacity for depth that constant interruption erodes.",
      },
      {
        type: "quote",
        text: "Slowing down isn't falling behind; it's showing up fully.",
        cite: "John Doe",
      },
    ],
  },
  {
    slug: "emotional-impact-of-architecture",
    title: "The Emotional Impact of Architecture and Space",
    excerpt:
      "Buildings shape how we feel before we consciously notice. Here's how design influences emotion, focus, and community.",
    category: "design",
    author: "alex-carter",
    date: "2026-07-12",
    readTime: "6 mins read",
    image: img("page/img-68.png"),
    views: 59,
    comments: 31,
    tags: ["design", "architecture", "space"],
    content: [
      {
        type: "p",
        text: "Neuroscience is catching up to what architects have always sensed: that ceiling height, daylight, and the rhythm of a facade change our mood and cognition.",
      },
      {
        type: "h2",
        text: "Designing for feeling",
      },
      {
        type: "p",
        text: "Rooms with generous natural light improve mood and productivity. Spaces with a clear centre encourage gathering. Materials that age gracefully—wood, stone, brick—create a sense of permanence that comfort us.",
      },
    ],
  },
  {
    slug: "minimalist-design",
    title: "Minimalist Design: Finding Beauty in Simplicity",
    excerpt:
      "Minimalism in design is more than an aesthetic—it's a discipline of removing what doesn't serve the user.",
    category: "design",
    author: "john-doe",
    date: "2026-07-10",
    readTime: "5 mins read",
    image: img("page/img-67.png"),
    views: 81,
    comments: 46,
    tags: ["design", "minimalism", "simplicity"],
    content: [
      {
        type: "p",
        text: "Minimalism is often mistaken for scarcity. Done well, it is the opposite: a deliberate choice about where attention goes, made possible by removing everything that competes with it.",
      },
      {
        type: "h2",
        text: "The discipline of subtraction",
      },
      {
        type: "p",
        text: "Every element on a screen or in a room should justify its place. Whitespace, silence, and restraint give the important things room to breathe—and give the eye a place to rest.",
      },
    ],
  },
  {
    slug: "fashion-tips-trends",
    title: "Fashion, Tips, Trends and Celebrity Style",
    excerpt: "A weekly digest of the looks, launches, and lives shaping what we wear.",
    category: "fashion",
    author: "evara-rose",
    date: "2026-07-08",
    readTime: "4 mins read",
    image: img("page/img-69.png"),
    views: 93,
    comments: 61,
    tags: ["fashion", "trends", "style"],
    content: [
      {
        type: "p",
        text: "Celebrity style has always moved markets, but the mechanism has changed. Looks now travel from red carpet to feed to factory in a matter of days.",
      },
      {
        type: "h2",
        text: "Trends to watch",
      },
      {
        type: "list",
        items: [
          "Tailored silhouettes with relaxed fits",
          "Statement accessories over logo prints",
          "Neutral palettes punctuated by a single accent colour",
        ],
      },
    ],
  },
  {
    slug: "science-of-happiness",
    title: "The Science of Happiness: What Actually Works",
    excerpt:
      "Decades of research point to a few habits that reliably improve wellbeing. The results may surprise you.",
    category: "science",
    author: "alex-carter",
    date: "2026-07-06",
    readTime: "7 mins read",
    image: img("page/img-66.png"),
    views: 74,
    comments: 52,
    tags: ["science", "happiness", "psychology"],
    content: [
      {
        type: "p",
        text: "Happiness research has matured from self-help platitudes into a rigorous field with surprisingly consistent findings.",
      },
      {
        type: "h2",
        text: "What the data says",
      },
      {
        type: "list",
        items: [
          "Strong social connections beat income in predicting wellbeing",
          "Gratitude practice shows measurable effects in weeks",
          "Regular movement outranks almost any lifestyle hack",
          "Experiences deliver more lasting joy than possessions",
        ],
      },
      {
        type: "quote",
        text: "We don't get happy by pursuing happiness directly; we get happy by living well.",
        cite: "Alex Carter",
      },
    ],
  },
  {
    slug: "mindful-living-digital-world",
    title: "The Rise of Mindful Living in a Digital World",
    excerpt: "A growing movement is pushing back against constant connectivity with intention and presence.",
    category: "lifestyle",
    author: "john-doe",
    date: "2026-07-04",
    readTime: "6 mins read",
    image: img("page/img-7.png"),
    views: 67,
    comments: 39,
    tags: ["mindfulness", "digital", "lifestyle"],
    content: [
      {
        type: "p",
        text: "The average person checks their phone over a hundred times a day. Mindful living is the deliberate counterweight: fewer, more intentional uses of technology.",
      },
      {
        type: "h2",
        text: "Design your attention",
      },
      {
        type: "p",
        text: "Turning off notifications, keeping the phone out of the bedroom, and scheduling distraction-free deep work are small interventions with outsized returns.",
      },
    ],
  },
  {
    slug: "conscious-consumerism",
    title: "Conscious Consumerism: Making Better Choices",
    excerpt: "What we buy says something about the world we want to live in. A guide to buying with intention.",
    category: "business",
    author: "sarah-wilson",
    date: "2026-07-02",
    readTime: "6 mins read",
    image: img("page/img-30.png"),
    views: 58,
    comments: 35,
    tags: ["consumerism", "business", "sustainability"],
    content: [
      {
        type: "p",
        text: "Conscious consumerism asks us to connect purchasing with values: durability over disposability, provenance over price, and repair over replacement.",
      },
      {
        type: "h2",
        text: "Buy less, choose well",
      },
      {
        type: "list",
        items: [
          "Invest in quality items designed to be repaired",
          "Research brands' supply chains and ethics",
          "Buy second-hand before buying new",
        ],
      },
    ],
  },
  {
    slug: "streaming-wars-2026",
    title: "Streaming Wars: Who's Winning in 2026?",
    excerpt: "Bundling, advertising, and global content are rewriting the streaming playbook.",
    category: "technology",
    author: "jane-smith",
    date: "2026-06-28",
    readTime: "6 mins read",
    image: img("page/img-28.png"),
    views: 89,
    comments: 71,
    tags: ["streaming", "media", "technology"],
    content: [
      {
        type: "p",
        text: "The streaming land grab is over; the consolidation has begun. Winners are being decided less by catalogues and more by pricing strategy and global reach.",
      },
      {
        type: "h2",
        text: "The battleground shifts",
      },
      {
        type: "p",
        text: "Ad-supported tiers have become the default on-ramp, bundling has returned, and international originals now travel as well as Hollywood blockbusters.",
      },
    ],
  },
  {
    slug: "cryptocurrency-2026",
    title: "Cryptocurrency in 2026: Innovation or Illusion?",
    excerpt: "After the crashes and the comebacks, crypto's real utility is finally being tested.",
    category: "business",
    author: "jane-smith",
    date: "2026-06-22",
    readTime: "8 mins read",
    image: img("page/img-29.png"),
    views: 77,
    comments: 88,
    tags: ["crypto", "business", "finance"],
    content: [
      {
        type: "p",
        text: "Volatility dominated the headlines, but the quieter story is infrastructure. Payments, settlement, and tokenised assets have found real, if unglamorous, uses.",
      },
      {
        type: "h2",
        text: "Separating signal from noise",
      },
      {
        type: "p",
        text: "Regulation has matured, institutional money has arrived, and the speculative froth has largely cleared. What remains is a technology with genuine niches—and a long way to go before it replaces anything.",
      },
    ],
  },
  {
    slug: "stay-informed-global-headlines",
    title: "Stay Informed with Global Headlines",
    excerpt: "A daily briefing on the stories shaping the world, distilled for the busy reader.",
    category: "culture",
    author: "alex-carter",
    date: "2026-07-01",
    readTime: "3 mins read",
    image: img("page/img-91.png"),
    views: 45,
    comments: 22,
    tags: ["news", "world", "culture"],
    content: [
      {
        type: "p",
        text: "Staying informed doesn't require drowning in headlines. A deliberate daily briefing, chosen from reliable sources, covers what matters without the noise.",
      },
      {
        type: "h2",
        text: "Build a better feed",
      },
      {
        type: "list",
        items: [
          "Follow beat reporters over breaking-news machines",
          "Read the full story, not just the headline",
          "Diversify your sources across perspectives",
        ],
      },
    ],
  },
];

export const heroPosts: Post[] = [
  posts[0],
  posts[1],
  posts[2],
  posts[3],
];

export const getPost = (slug: string): Post | undefined =>
  posts.find((p) => p.slug === slug);

export const relatedPosts = (post: Post, count = 3): Post[] =>
  posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(posts.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, count);

export const formatDate = (iso: string): string => {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatDateLong = (iso: string): string => {
  const d = new Date(iso + "T00:00:00");
  const day = d.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
          ? "rd"
          : "th";
  return d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).replace(/\d+/, `${day}${suffix}`);
};

export const popularTags: { name: string; count: number }[] = [
  { name: "People", count: 168 },
  { name: "Fashion", count: 68 },
  { name: "Intelligence", count: 116 },
  { name: "Food", count: 78 },
  { name: "Business", count: 26 },
  { name: "Design", count: 25 },
  { name: "Technology", count: 85 },
  { name: "Science", count: 120 },
  { name: "Innovation", count: 63 },
];

export const PAGE_SIZE = 8;
