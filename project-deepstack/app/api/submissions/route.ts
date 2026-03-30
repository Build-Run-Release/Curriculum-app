import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { challengeId, code, bundleSize, execTime, securityIssues } = body;

    // Mock validation and processing
    const submission = {
      id: `sub_${Date.now()}`,
      userId: 'demo-user-id',
      challengeId,
      code,
      bundleSize,
      execTime,
      securityIssues,
      passed: true,
      score: 85,
      feedback: 'Great solution! Consider optimizing bundle size.',
      createdAt: new Date(),
    };

    // Mock badge calculation
    const badges = [];
    if (bundleSize < 15) {
      badges.push({
        id: 'badge_1',
        name: 'Bundle Optimizer',
        description: 'Achieved excellent bundle size',
        icon: '⚡',
        type: 'optimization',
      });
    }
    if (securityIssues.length === 0) {
      badges.push({
        id: 'badge_2',
        name: 'Security Expert',
        description: 'No security issues detected',
        icon: '🛡️',
        type: 'security',
      });
    }

    return NextResponse.json({
      success: true,
      submission,
      badges,
    });
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit solution' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Mock submissions data
    const submissions = [
      {
        id: 'sub_1',
        userId: 'demo-user-id',
        challengeId: 'challenge_1',
        code: '// Solution code here',
        bundleSize: 12.5,
        execTime: 85,
        passed: true,
        score: 92,
        createdAt: new Date(Date.now() - 86400000),
      },
    ];

    return NextResponse.json({
      success: true,
      submissions,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}
