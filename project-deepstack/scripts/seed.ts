import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { paths, securityPath, databasePath, concurrencyPath, performancePath } from '../lib/curriculum';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with integrated curriculum...');

  try {
    // Check existing paths
    const existingPaths = await prisma.path.findMany();
    let createdPaths;

    if (existingPaths.length === 0) {
      createdPaths = await Promise.all([
        prisma.path.create({
          data: {
            name: 'security',
            title: 'Security & Identity',
            description: 'Master authentication, authorization, and security best practices',
            icon: 'Shield',
            color: 'blue',
            difficulty: 'advanced',
            estimatedHours: 280,
            order: 1,
            requiredTier: 'FREE',
            isPremium: false
          },
        }),
        prisma.path.create({
          data: {
            name: 'database',
            title: 'Database Design & Optimization',
            description: 'Build robust database schemas, optimize queries, and handle data at scale',
            icon: 'Database',
            color: 'green',
            difficulty: 'intermediate',
            estimatedHours: 240,
            order: 2,
            requiredTier: 'PRO_ACCELERATOR',
            isPremium: true
          },
        }),
        prisma.path.create({
          data: {
            name: 'concurrency',
            title: 'Concurrency & Performance',
            description: 'Master parallel processing, caching strategies, and real-time systems',
            icon: 'Zap',
            color: 'purple',
            difficulty: 'advanced',
            estimatedHours: 220,
            order: 3,
            requiredTier: 'PRO_ACCELERATOR',
            isPremium: true
          },
        }),
        prisma.path.create({
          data: {
            name: 'performance',
            title: 'Performance & Scalability',
            description: 'Optimize applications for enterprise-grade performance and scalability',
            icon: 'Target',
            color: 'orange',
            difficulty: 'expert',
            estimatedHours: 300,
            order: 4,
            requiredTier: 'ARCHITECT_MASTERY',
            isPremium: true
          },
        }),
      ]);
    } else {
      createdPaths = existingPaths;
      console.log('📚 Using existing paths');
    }

    // Create demo user with tier
    let user = await prisma.user.findUnique({
      where: { email: 'demo@deepstack.app' }
    });
    
    if (!user) {
      const hashedPassword = await bcrypt.hash('demo123', 10);
      user = await prisma.user.create({
        data: {
          email: 'demo@deepstack.app',
          username: 'demo',
          name: 'Demo User',
          tier: 'PRO_ACCELERATOR',
          tierExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
        },
      });
    }

    console.log('✅ Database seeded successfully!');
    console.log(`📚 Created ${createdPaths.length} learning paths`);
    console.log(`👤 Created demo user: demo@deepstack.app`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
