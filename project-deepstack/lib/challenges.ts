import { prisma } from '@/lib/prisma';
import { Challenge } from '@/lib/types';

export async function getChallengeById(id: string): Promise<Challenge | null> {
  try {
    const challenge = await prisma.challenge.findUnique({
      where: { id },
      include: {
        path: true,
        badges: true
      }
    });

    if (!challenge) return null;

    return {
      id: challenge.id,
      pathId: challenge.pathId,
      title: challenge.title,
      description: challenge.description,
      content: challenge.content as any,
      difficulty: challenge.difficulty,
      tags: challenge.tags,
      maxBundleSize: challenge.maxBundleSize,
      maxExecutionTime: challenge.maxExecutionTime,
      securityLevel: challenge.securityLevel,
    };
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return null;
  }
}

export async function getAllChallenges(): Promise<Challenge[]> {
  try {
    const challenges = await prisma.challenge.findMany({
      include: {
        path: true
      },
      orderBy: { id: 'asc' }
    });

    return challenges.map(challenge => ({
      id: challenge.id,
      pathId: challenge.pathId,
      title: challenge.title,
      description: challenge.description,
      content: challenge.content as any,
      difficulty: challenge.difficulty,
      tags: challenge.tags,
      maxBundleSize: challenge.maxBundleSize,
      maxExecutionTime: challenge.maxExecutionTime,
      securityLevel: challenge.securityLevel,
    }));
  } catch (error) {
    console.error('Error fetching challenges:', error);
    return [];
  }
}
