import { prisma } from '@/lib/prisma';
import { Path, Challenge } from '@/lib/types';

export async function getPathBySlug(slug: string): Promise<Path | null> {
  try {
    const path = await prisma.path.findUnique({
      where: { name: slug },
      include: {
        challenges: {
          orderBy: { id: 'asc' }
        }
      }
    });

    if (!path) return null;

    return {
      id: path.id,
      name: path.name,
      title: path.title,
      description: path.description,
      icon: path.icon,
      color: path.color,
      difficulty: path.difficulty,
      estimatedHours: path.estimatedHours,
    };
  } catch (error) {
    console.error('Error fetching path:', error);
    return null;
  }
}

export async function getAllPaths(): Promise<Path[]> {
  try {
    const paths = await prisma.path.findMany({
      orderBy: { name: 'asc' }
    });

    return paths.map(path => ({
      id: path.id,
      name: path.name,
      title: path.title,
      description: path.description,
      icon: path.icon,
      color: path.color,
      difficulty: path.difficulty,
      estimatedHours: path.estimatedHours,
    }));
  } catch (error) {
    console.error('Error fetching paths:', error);
    return [];
  }
}

export async function getChallengesByPath(pathId: string): Promise<Challenge[]> {
  try {
    const challenges = await prisma.challenge.findMany({
      where: { pathId },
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
