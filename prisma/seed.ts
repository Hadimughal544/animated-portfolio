import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import bcrypt from "bcryptjs";

neonConfig.webSocketConstructor = ws;

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  { name: "Wedding", slug: "wedding", sortOrder: 1 },
  { name: "Fashion", slug: "fashion", sortOrder: 2 },
  { name: "Portrait", slug: "portrait", sortOrder: 3 },
  { name: "Travel", slug: "travel", sortOrder: 4 },
  { name: "Street", slug: "street", sortOrder: 5 },
  { name: "Commercial", slug: "commercial", sortOrder: 6 },
  { name: "Nature", slug: "nature", sortOrder: 7 },
  { name: "Wildlife", slug: "wildlife", sortOrder: 8 },
  { name: "Architecture", slug: "architecture", sortOrder: 9 },
];

const PROJECTS = [
  {
    title: "Golden Hour Vows",
    slug: "golden-hour-vows",
    category: "wedding",
    description:
      "An intimate destination wedding bathed in warm evening light. Soft film tones, candid emotion, and cinematic storytelling from getting ready through the last dance.",
    cover: unsplash("photo-1519741497674-611481863552"),
    camera: "Sony A7IV",
    lens: "35mm f/1.4 GM",
    location: "Amalfi Coast, Italy",
    client: "Sofia & Marco",
    year: 2024,
    featured: true,
    images: [
      unsplash("photo-1519741497674-611481863552"),
      unsplash("photo-1606216794074-735e91aa2c92"),
      unsplash("photo-1465495976277-4387d4b0b4c6"),
      unsplash("photo-1519225421980-715cb0215aed"),
    ],
  },
  {
    title: "Noir Editorial",
    slug: "noir-editorial",
    category: "fashion",
    description:
      "High-contrast fashion editorial exploring shadow, silhouette, and raw texture. Shot on location in an abandoned textile mill.",
    cover: unsplash("photo-1469334031218-e382a71b716b"),
    camera: "Canon R5",
    lens: "85mm f/1.2",
    location: "Brooklyn, NY",
    client: "Atelier Noir",
    year: 2025,
    featured: true,
    images: [
      unsplash("photo-1469334031218-e382a71b716b"),
      unsplash("photo-1515886657613-9f3515b0c78f"),
      unsplash("photo-1509631179647-0177331693ae"),
      unsplash("photo-1483985988355-763728e1935b"),
    ],
  },
  {
    title: "Quiet Strength",
    slug: "quiet-strength",
    category: "portrait",
    description:
      "Character-driven portraiture focused on presence over pose. Natural light, muted palette, honest expression.",
    cover: unsplash("photo-1531746020798-e6953c6e8e04"),
    camera: "Fujifilm GFX 100S",
    lens: "110mm f/2",
    location: "Studio, Lahore",
    client: "Private Commission",
    year: 2024,
    featured: true,
    images: [
      unsplash("photo-1531746020798-e6953c6e8e04"),
      unsplash("photo-1494790108377-be9c29b29330"),
      unsplash("photo-1507003211169-0a1dd7228f2d"),
      unsplash("photo-1544005313-94ddf0286df2"),
    ],
  },
  {
    title: "Sahara Light",
    slug: "sahara-light",
    category: "travel",
    description:
      "A journey through dune fields and desert towns — vast skies, wind-carved textures, and fleeting human moments.",
    cover: unsplash("photo-1547235001-d703406d3f17"),
    camera: "Sony A7R V",
    lens: "24-70mm f/2.8 GM II",
    location: "Morocco",
    client: "Personal",
    year: 2023,
    featured: true,
    images: [
      unsplash("photo-1547235001-d703406d3f17"),
      unsplash("photo-1542401886-65d6c61db217"),
      unsplash("photo-1518709268805-4e9042af9f23"),
      unsplash("photo-1469854523086-cc02fe5d8800"),
    ],
  },
  {
    title: "City Pulse",
    slug: "city-pulse",
    category: "street",
    description:
      "Street photography capturing rhythm, gesture, and coincidence in dense urban environments.",
    cover: unsplash("photo-1449824913935-59a10b8d2000"),
    camera: "Leica Q3",
    lens: "28mm Summilux",
    location: "Tokyo, Japan",
    client: "Personal",
    year: 2024,
    featured: false,
    images: [
      unsplash("photo-1449824913935-59a10b8d2000"),
      unsplash("photo-1477959858617-67f85cf4f1df"),
      unsplash("photo-1514565131-fce0801e5785"),
      unsplash("photo-1496442226666-8d4d0e62e6e9"),
    ],
  },
  {
    title: "Brand Essence",
    slug: "brand-essence",
    category: "commercial",
    description:
      "Product and lifestyle campaign imagery crafted for premium brand storytelling across print and digital.",
    cover: unsplash("photo-1441986300917-64674bd600d8"),
    camera: "Phase One IQ4",
    lens: "80mm LS",
    location: "Dubai Studio",
    client: "Lumina Goods",
    year: 2025,
    featured: true,
    images: [
      unsplash("photo-1441986300917-64674bd600d8"),
      unsplash("photo-1523275335684-37898b6baf30"),
      unsplash("photo-1505740420928-5e560c06d30e"),
      unsplash("photo-1572635196237-14b3f281503f"),
    ],
  },
  {
    title: "Forest Breath",
    slug: "forest-breath",
    category: "nature",
    description:
      "Immersive nature study of mist, canopy light, and quiet woodland atmospheres.",
    cover: unsplash("photo-1441974231531-c6227db76b6e"),
    camera: "Nikon Z8",
    lens: "14-24mm f/2.8",
    location: "Pacific Northwest",
    client: "Personal",
    year: 2023,
    featured: false,
    images: [
      unsplash("photo-1441974231531-c6227db76b6e"),
      unsplash("photo-1511497584788-876760111969"),
      unsplash("photo-1470071459604-3b5ec3a7fe05"),
      unsplash("photo-1426604966848-d7adac402bff"),
    ],
  },
  {
    title: "Wild Gaze",
    slug: "wild-gaze",
    category: "wildlife",
    description:
      "Intimate wildlife portraits emphasizing eye contact, habitat context, and ethical distance.",
    cover: unsplash("photo-1549366021-9f761d450615"),
    camera: "Canon R3",
    lens: "600mm f/4",
    location: "Serengeti, Tanzania",
    client: "Wildlife Trust",
    year: 2024,
    featured: false,
    images: [
      unsplash("photo-1549366021-9f761d450615"),
      unsplash("photo-1564760055775-d63b17a55c44"),
      unsplash("photo-1474511320723-9a56873867b5"),
      unsplash("photo-1535083783855-76ae62b2914e"),
    ],
  },
  {
    title: "Concrete Poetry",
    slug: "concrete-poetry",
    category: "architecture",
    description:
      "Architectural studies of light, geometry, and material — modernist forms reduced to pure composition.",
    cover: unsplash("photo-1487958449943-2429e8be8625"),
    camera: "Sony A7R V",
    lens: "16-35mm f/2.8 GM",
    location: "Barcelona, Spain",
    client: "Arch Digest Feature",
    year: 2025,
    featured: true,
    images: [
      unsplash("photo-1487958449943-2429e8be8625"),
      unsplash("photo-1511818966892-d7d671e672a2"),
      unsplash("photo-1493397212122-2b85dda8106b"),
      unsplash("photo-1448630360428-65456885c650"),
    ],
  },
  {
    title: "Midnight Ceremony",
    slug: "midnight-ceremony",
    category: "wedding",
    description: "Candlelit reception and midnight portraits with deep blacks and luminous skin tones.",
    cover: unsplash("photo-1511285560929-80b456fea0bc"),
    camera: "Sony A7IV",
    lens: "50mm f/1.2 GM",
    location: "Riyadh, KSA",
    client: "Aisha & Omar",
    year: 2025,
    featured: false,
    images: [
      unsplash("photo-1511285560929-80b456fea0bc"),
      unsplash("photo-1522673607200-164d1b6ce486"),
      unsplash("photo-1532712938310-34cb3982ef74"),
    ],
  },
  {
    title: "Silk & Smoke",
    slug: "silk-and-smoke",
    category: "fashion",
    description: "Movement-driven fashion series with fabric in motion and controlled haze.",
    cover: unsplash("photo-1496747611176-843222e1e57c"),
    camera: "Canon R5",
    lens: "50mm f/1.2",
    location: "Paris",
    client: "Maison Élan",
    year: 2024,
    featured: false,
    images: [
      unsplash("photo-1496747611176-843222e1e57c"),
      unsplash("photo-1558171813-4c088753af8f"),
      unsplash("photo-1487222477894-8943e31ef7b2"),
    ],
  },
  {
    title: "Faces of Craft",
    slug: "faces-of-craft",
    category: "portrait",
    description: "Documentary portraits of artisans in their workshops across South Asia.",
    cover: unsplash("photo-1506794778202-cad84cf45f1d"),
    camera: "Leica M11",
    lens: "50mm Summicron",
    location: "Lahore & Karachi",
    client: "Craft Foundation",
    year: 2023,
    featured: false,
    images: [
      unsplash("photo-1506794778202-cad84cf45f1d"),
      unsplash("photo-1438761681033-6461ffad8d80"),
      unsplash("photo-1472099645785-5658abf4ff4e"),
    ],
  },
  {
    title: "Nordic Silence",
    slug: "nordic-silence",
    category: "travel",
    description: "Minimal winter landscapes and quiet villages under pale northern light.",
    cover: unsplash("photo-1483347756197-71ef80e95f73"),
    camera: "Sony A7R V",
    lens: "24mm f/1.4 GM",
    location: "Iceland",
    client: "Personal",
    year: 2024,
    featured: false,
    images: [
      unsplash("photo-1483347756197-71ef80e95f73"),
      unsplash("photo-1506905925346-21bda4d32df4"),
      unsplash("photo-1464822759023-fed622ff2c3b"),
    ],
  },
  {
    title: "Night Market",
    slug: "night-market",
    category: "street",
    description: "Neon reflections, steam, and fleeting transactions after dark.",
    cover: unsplash("photo-1555881400-74d7acaacd8b"),
    camera: "Fujifilm X-T5",
    lens: "23mm f/1.4",
    location: "Hong Kong",
    client: "Personal",
    year: 2025,
    featured: false,
    images: [
      unsplash("photo-1555881400-74d7acaacd8b"),
      unsplash("photo-1542051841857-5f90071e7989"),
      unsplash("photo-1519501025264-65ba15a82390"),
    ],
  },
  {
    title: "Object Study",
    slug: "object-study",
    category: "commercial",
    description: "Precision product photography with sculptural lighting and clean negative space.",
    cover: unsplash("photo-1526170375885-4d8ecf77b99f"),
    camera: "Hasselblad X2D",
    lens: "90mm f/2.5",
    location: "Studio",
    client: "Aether Watches",
    year: 2025,
    featured: false,
    images: [
      unsplash("photo-1526170375885-4d8ecf77b99f"),
      unsplash("photo-1523170335258-f5ed11844a49"),
      unsplash("photo-1560343090-f0409e92791a"),
    ],
  },
  {
    title: "Alpine Edge",
    slug: "alpine-edge",
    category: "nature",
    description: "Ridgelines, glaciers, and high-altitude weather drama.",
    cover: unsplash("photo-1464822759023-fed622ff2c3b"),
    camera: "Nikon Z8",
    lens: "70-200mm f/2.8",
    location: "Swiss Alps",
    client: "Outdoor Mag",
    year: 2024,
    featured: false,
    images: [
      unsplash("photo-1464822759023-fed622ff2c3b"),
      unsplash("photo-1454496522488-7a8e488e8606"),
      unsplash("photo-1486870591958-9b9d0d1dda99"),
    ],
  },
  {
    title: "Predator Light",
    slug: "predator-light",
    category: "wildlife",
    description: "Big cat studies at dawn and dusk when the light turns liquid gold.",
    cover: unsplash("photo-1546182990-dffeafbe841d"),
    camera: "Canon R3",
    lens: "400mm f/2.8",
    location: "Kruger, South Africa",
    client: "Conservation NGO",
    year: 2023,
    featured: false,
    images: [
      unsplash("photo-1546182990-dffeafbe841d"),
      unsplash("photo-1614027164847-1b28cfe1df60"),
      unsplash("photo-1516426122078-c23e76319801"),
    ],
  },
  {
    title: "Vertical City",
    slug: "vertical-city",
    category: "architecture",
    description: "Skyscraper abstractions — glass, steel, and sky treated as graphic planes.",
    cover: unsplash("photo-1486325212027-8081e485255e"),
    camera: "Sony A7R V",
    lens: "12-24mm f/2.8 GM",
    location: "Dubai Marina",
    client: "Urban Form Studio",
    year: 2025,
    featured: false,
    images: [
      unsplash("photo-1486325212027-8081e485255e"),
      unsplash("photo-1444723121867-7a241cacace9"),
      unsplash("photo-1493397212122-2b85dda8106b"),
    ],
  },
];

const POSTS = [
  {
    title: "How I Light Destination Weddings",
    slug: "how-i-light-destination-weddings",
    excerpt: "A practical approach to reading natural light on wedding days abroad.",
    content: `## Reading the room — and the sky

Destination weddings rarely give you a lighting truck. You get weather, architecture, and timing.

### Golden hour first

I plan portraits around the last 40 minutes of daylight. Everything else is documentary coverage that can live in mixed light.

### Bounce and negative fill

A simple white reflector and a black flag solve more problems than any flash preset.

### Trust your histogram

On bright beaches and desert dunes, LCD brightness lies. The histogram does not.`,
    cover: unsplash("photo-1519741497674-611481863552", 1200),
    featured: true,
    category: "Technique",
  },
  {
    title: "Building a Cinematic Color Palette",
    slug: "cinematic-color-palette",
    excerpt: "How I shape mood in Lightroom without crushing skin tones.",
    content: `## Color is emotion

I start every series with a reference frame — film stills, paintings, or previous work — then build a LUT-like look with curves and HSL.

Never sacrifice skin for vibe. Lift shadows carefully and keep red/orange channels honest.`,
    cover: unsplash("photo-1469334031218-e382a71b716b", 1200),
    featured: true,
    category: "Editing",
  },
  {
    title: "Packing Light for Travel Assignments",
    slug: "packing-light-travel",
    excerpt: "My two-body, three-lens kit for international shoots.",
    content: `## Less gear, more presence

Two bodies, three primes or a zoom pair, spare batteries, and a compact flash. That's it.

The goal is to move freely and stay present with people — not babysit luggage.`,
    cover: unsplash("photo-1547235001-d703406d3f17", 1200),
    featured: false,
    category: "Gear",
  },
  {
    title: "Directing Without Directing",
    slug: "directing-without-directing",
    excerpt: "Prompting natural moments in portrait and wedding work.",
    content: `## Soft prompts

Instead of rigid poses I give actions: walk toward me, look at each other, breathe. Movement creates honesty.

Silence is also a tool — people fill it with real expressions.`,
    cover: unsplash("photo-1531746020798-e6953c6e8e04", 1200),
    featured: false,
    category: "Technique",
  },
  {
    title: "Why I Still Shoot Manual",
    slug: "why-i-still-shoot-manual",
    excerpt: "Intentional exposure in a world of auto-everything.",
    content: `## Control creates consistency

Manual exposure keeps a series cohesive. Auto modes chase every highlight — I choose the mood.`,
    cover: unsplash("photo-1502920917128-1aa500764cbd", 1200),
    featured: false,
    category: "Philosophy",
  },
  {
    title: "Behind the Sahara Series",
    slug: "behind-the-sahara-series",
    excerpt: "Dust, logistics, and the frames that almost didn't happen.",
    content: `## The journey

Crossing into the dunes meant early starts, sand-sealed bags, and trusting local guides.

The best frames came when plans failed and we waited for light instead of chasing locations.`,
    cover: unsplash("photo-1542401886-65d6c61db217", 1200),
    featured: false,
    category: "Stories",
  },
];

const TESTIMONIALS = [
  {
    name: "Sofia Rossi",
    role: "Bride",
    avatarUrl: unsplash("photo-1494790108377-be9c29b29330", 200),
    rating: 5,
    quote:
      "Haider captured our wedding like a film — every quiet glance, every tear. We relive the day every time we open the gallery.",
  },
  {
    name: "Elena Voss",
    role: "Creative Director, Atelier Noir",
    avatarUrl: unsplash("photo-1438761681033-6461ffad8d80", 200),
    rating: 5,
    quote:
      "Rare to find a photographer who understands both fashion language and pure craft. The Noir editorial exceeded every brief.",
  },
  {
    name: "James Okonkwo",
    role: "Founder, Lumina Goods",
    avatarUrl: unsplash("photo-1507003211169-0a1dd7228f2d", 200),
    rating: 5,
    quote:
      "Commercial work that still feels artistic. Our conversion rates spoke for themselves after the campaign launch.",
  },
  {
    name: "Aisha Rahman",
    role: "Bride",
    avatarUrl: unsplash("photo-1544005313-94ddf0286df2", 200),
    rating: 5,
    quote:
      "Calm presence, cinematic eye, and impeccable professionalism. Guests still talk about how unobtrusive he was.",
  },
  {
    name: "Marcus Chen",
    role: "Editor, Urban Form",
    avatarUrl: unsplash("photo-1472099645785-5658abf4ff4e", 200),
    rating: 5,
    quote:
      "Architecture photography with soul — geometry without coldness. A pleasure to collaborate with.",
  },
  {
    name: "Layla Al-Hassan",
    role: "Brand Manager",
    avatarUrl: unsplash("photo-1534528741775-53994a69daeb", 200),
    rating: 5,
    quote:
      "From moodboards to final delivery, every step felt luxury. Haider elevates a brand's visual identity overnight.",
  },
  {
    name: "Tom Bradley",
    role: "Groom",
    avatarUrl: unsplash("photo-1500648767791-00dcc994a43e", 200),
    rating: 5,
    quote:
      "I hate being photographed. Somehow I look like myself — confident, relaxed. That takes real skill.",
  },
  {
    name: "Nadia Petrov",
    role: "Art Director",
    avatarUrl: unsplash("photo-1580489944761-15a19d654956", 200),
    rating: 5,
    quote:
      "His sense of timing and light is instinctive. We booked him for three campaigns after the first shoot.",
  },
];

async function main() {
  console.log("Seeding database...");

  await prisma.pageView.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.projectImage.deleteMany();
  await prisma.project.deleteMany();
  await prisma.category.deleteMany();
  await prisma.post.deleteMany();
  await prisma.postCategory.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("admin123", 12);
  await prisma.user.create({
    data: {
      name: "Muhammad Haider",
      email: "admin@muhammadhaider.com",
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const c of CATEGORIES) {
    await prisma.category.create({ data: c });
  }

  const cats = await prisma.category.findMany();
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  const tagNames = ["cinematic", "natural-light", "editorial", "documentary", "luxury", "film-look"];
  for (const name of tagNames) {
    await prisma.tag.create({
      data: { name, slug: name },
    });
  }
  const tags = await prisma.tag.findMany();

  for (const p of PROJECTS) {
    const project = await prisma.project.create({
      data: {
        title: p.title,
        slug: p.slug,
        description: p.description,
        coverUrl: p.cover,
        camera: p.camera,
        lens: p.lens,
        location: p.location,
        client: p.client,
        year: p.year,
        featured: p.featured,
        published: true,
        categoryId: catMap[p.category],
        seoTitle: `${p.title} — Muhammad Haider`,
        seoDescription: p.description.slice(0, 155),
        tags: { connect: [{ id: tags[Math.floor(Math.random() * tags.length)].id }] },
        images: {
          create: p.images.map((url, i) => ({
            url,
            alt: `${p.title} — image ${i + 1}`,
            sortOrder: i,
            width: 1600,
            height: i % 2 === 0 ? 1067 : 2400,
            aperture: "f/1.8",
            shutterSpeed: "1/320",
            iso: "200",
            focalLength: "35mm",
            isBts: i === p.images.length - 1,
            likes: Math.floor(Math.random() * 40),
          })),
        },
      },
    });
    console.log("  project:", project.slug);
  }

  const postCatNames = ["Technique", "Editing", "Gear", "Philosophy", "Stories"];
  for (const name of postCatNames) {
    await prisma.postCategory.create({
      data: { name, slug: name.toLowerCase() },
    });
  }
  const postCats = await prisma.postCategory.findMany();
  const postCatMap = Object.fromEntries(postCats.map((c) => [c.name, c.id]));

  for (const post of POSTS) {
    await prisma.post.create({
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverUrl: post.cover,
        status: "PUBLISHED",
        featured: post.featured,
        readingTime: Math.max(2, Math.ceil(post.content.split(/\s+/).length / 200)),
        categoryId: postCatMap[post.category],
        publishedAt: new Date(),
        seoTitle: post.title,
        seoDescription: post.excerpt,
      },
    });
  }

  for (const [i, t] of TESTIMONIALS.entries()) {
    await prisma.testimonial.create({
      data: { ...t, sortOrder: i, visible: true },
    });
  }

  await prisma.booking.createMany({
    data: [
      {
        name: "Sarah Mitchell",
        email: "sarah@example.com",
        phone: "+1 555 0100",
        eventType: "Wedding",
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 45),
        time: "14:00",
        location: "Bali",
        budget: "$5000-$8000",
        message: "Looking for full-day coverage.",
        status: "PENDING",
      },
      {
        name: "Omar Khalid",
        email: "omar@example.com",
        eventType: "Portrait",
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12),
        time: "10:00",
        location: "Dubai",
        budget: "$1500",
        status: "CONFIRMED",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Lisa Wong",
      email: "lisa@example.com",
      subject: "Collaboration inquiry",
      message: "We'd love to feature your work in our upcoming issue.",
      status: "NEW",
    },
  });

  await prisma.newsletterSubscriber.createMany({
    data: [
      { email: "fan1@example.com" },
      { email: "fan2@example.com" },
      { email: "fan3@example.com" },
    ],
  });

  const settings: Record<string, string> = {
    siteName: "Muhammad Haider",
    tagline: "Photographer · Visual Storyteller",
    email: "hello@muhammadhaider.com",
    phone: "+1 (555) 123-4567",
    address: "Available worldwide · Based in Dubai & Lahore",
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    twitter: "https://x.com/",
    youtube: "https://youtube.com/",
    vimeo: "https://vimeo.com/",
    musicUrl: "",
    protectImages: "true",
    aboutBio:
      "Muhammad Haider is a destination photographer specializing in cinematic weddings, fashion editorials, and brand storytelling. His work balances documentary honesty with a refined, film-inspired aesthetic.",
    yearsExperience: "12",
    totalShoots: "480",
    awardsCount: "24",
    clientsCount: "350",
  };

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.create({ data: { key, value } });
  }

  // Sample page views for analytics
  const paths = ["/", "/portfolio", "/about", "/services", "/blog", "/contact"];
  const views = [];
  for (let d = 0; d < 30; d++) {
    for (const path of paths) {
      const count = Math.floor(Math.random() * 20) + 1;
      for (let i = 0; i < count; i++) {
        views.push({
          path,
          createdAt: new Date(Date.now() - d * 24 * 60 * 60 * 1000),
        });
      }
    }
  }
  await prisma.pageView.createMany({ data: views });

  console.log("Seed complete.");
  console.log("Admin login: admin@muhammadhaider.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
