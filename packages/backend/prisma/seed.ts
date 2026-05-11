import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_RULES = [
  {
    keywords: ['hello', 'hi', 'hey', 'greetings'],
    response: 'Hello! How can I assist you today?',
  },
  {
    keywords: ['price', 'cost', 'pricing', 'plan', 'subscription'],
    response: 'Our pricing starts at $9.99/month. We also offer a free tier with limited features.',
  },
  {
    keywords: ['help', 'support', 'assist', 'issue', 'problem'],
    response: "I'm here to help. What can I do for you? You can describe your issue and I'll do my best to assist.",
  },
  {
    keywords: ['features', 'services', 'offer', 'capabilities'],
    response: 'We offer various features including cloud storage, real-time sync, team collaboration, and 24/7 support.',
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'ciao'],
    response: 'Goodbye! Feel free to come back anytime. Have a great day!',
  },
  {
    keywords: ['contact', 'email', 'phone', 'reach'],
    response: 'You can reach our support team at support@minichat.io or call us at +1-800-MINI-CHAT.',
  },
];

async function main() {
  const existing = await prisma.keywordRule.count();

  if (existing > 0) {
    console.log(`Seed skipped: ${existing} keyword rules already present.`);
    return;
  }

  console.log('Seeding keyword rules...');

  for (const rule of DEFAULT_RULES) {
    await prisma.keywordRule.create({ data: rule });
  }

  console.log(`Seeded ${DEFAULT_RULES.length} keyword rules.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
