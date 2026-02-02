import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const SEED_ITEMS = [
  {
    title: 'Leavenworth Winter Weekend',
    description: 'Experience the Bavarian village magic covered in snow, with twinkling lights and cozy mountain vibes. Hot cocoa, Christmas markets, and alpine charm await!',
    location: 'Leavenworth, WA',
    tags: JSON.stringify(['winter', 'christmas', 'village', 'cozy']),
    seasonBest: 'winter',
    status: 'completed',
    completedAt: new Date('2024-12-15'),
    suggestionText: '🎄 Best visited mid-December through February\n❄️ Book lodging early - it fills up fast!\n🏔️ Try: sledding at Ski Hill, ice skating in Front Street Park\n☕ Don\'t miss: München Haus for bratwurst & Hot Shots Espresso',
  },
  {
    title: 'Mt. Rainier Wildflowers Hike',
    description: 'Paradise lives up to its name when the alpine meadows explode with wildflowers. Miles of trails through lupine, paintbrush, and avalanche lilies with glacial views.',
    location: 'Paradise, Mount Rainier National Park',
    tags: JSON.stringify(['hiking', 'nature', 'photography', 'summer']),
    seasonBest: 'summer',
    status: 'planned',
    targetDate: new Date('2026-07-20'),
    suggestionText: '🌸 Peak bloom: mid-July to early August\n⏰ Arrive by 7am to beat crowds and parking chaos\n🥾 Try: Skyline Trail Loop (5.5 mi, moderate)\n🧊 Bring layers - weather changes fast at 5,400 ft\n📸 Golden hour: evening light on the Tatoosh Range is magical',
  },
  {
    title: 'San Juan Islands Whale Watching',
    description: 'Cruise through the emerald waters of the Salish Sea in search of orcas, humpbacks, and minke whales. Seals, eagles, and porpoises are bonus sightings!',
    location: 'Friday Harbor, San Juan Island',
    tags: JSON.stringify(['wildlife', 'ocean', 'boat tour', 'family-friendly']),
    seasonBest: 'summer',
    status: 'in-progress',
    targetDate: new Date('2026-05-15'),
    suggestionText: '🐋 Best months: May-September (peak: July-August)\n🚢 Book tours from Friday Harbor or Anacortes\n📷 Bring a telephoto lens or binoculars\n🦭 Also watch for: harbor seals, bald eagles, sea lions\n🍽️ Nearby: explore Friday Harbor shops & grab fish & chips',
  },
  {
    title: 'Olympic National Park Rainforest Day',
    description: 'Step into a real temperate rainforest - towering Sitka spruce, moss-draped maples, and the sound of ancient rivers. The Hoh Rainforest is otherworldly green.',
    location: 'Hoh Rainforest, Olympic National Park',
    tags: JSON.stringify(['rainforest', 'hiking', 'nature', 'photography']),
    seasonBest: 'spring',
    status: 'planned',
    suggestionText: '🌧️ Best time: April-May (everything is lush!) or Sept-Oct (fewer crowds)\n🥾 Must-do: Hall of Mosses Trail (0.8 mi, easy & magical)\n📸 Bring: waterproof gear and embrace the drizzle\n🦌 Watch for: Roosevelt elk in meadows\n⏱️ Plan 3-4 hours from Seattle (it\'s worth the drive!)',
  },
  {
    title: 'Northern Lights Chase (Maybe!)',
    description: 'Venture to the darkest skies in Washington to catch the aurora borealis during a strong solar storm. It\'s rare this far south, but when it happens... pure magic.',
    location: 'North Cascades or San Juan Islands',
    tags: JSON.stringify(['aurora', 'stargazing', 'adventure', 'bucket-list']),
    seasonBest: 'winter',
    status: 'planned',
    suggestionText: '🌌 Best chance: Sept-March during strong solar activity\n📱 Monitor: NOAA Aurora Forecast & spaceweather.com\n🌑 New moon nights = darker skies\n📍 Dark sky spots: North Cascades Hwy, Artist Point, or dark beaches\n🎯 Realistic expectation: faint green glow on horizon (still amazing!)\n📷 Long exposure camera helps capture what eyes might miss',
  },
];

async function main() {
  console.log('🌲 Seeding Seattle Bucket List database...');

  // Create default password (user should change this!)
  const defaultPassword = process.env.APP_PASSWORD || 'seattle2026';
  const passwordHash = await bcrypt.hash(defaultPassword, 10);

  // Upsert settings
  await prisma.settings.upsert({
    where: { id: 'settings' },
    update: { passwordHash },
    create: {
      id: 'settings',
      passwordHash,
      updatedAt: new Date(),
    },
  });

  console.log('✅ Settings created with password');

  // Create seed bucket list items
  for (const item of SEED_ITEMS) {
    await prisma.bucketListItem.create({
      data: item,
    });
    console.log(`✅ Created: ${item.title}`);
  }

  console.log('🎉 Seeding complete! Your Seattle adventures await!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
