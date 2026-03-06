import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prismadb";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { trainingId } = await req.json();

    if (!trainingId) {
      return NextResponse.json({ error: "Missing trainingId" }, { status: 400 });
    }

    // Mark as completed
    const progress = await prisma.userProgress.upsert({
      where: {
        userId_trainingId: {
          userId: session.user.id,
          trainingId: trainingId
        }
      },
      update: {
        completed: true,
        completedAt: new Date()
      },
      create: {
        userId: session.user.id,
        trainingId: trainingId,
        completed: true,
        completedAt: new Date()
      }
    });

    // Check if the training has an associated badge
    const training = await prisma.training.findUnique({
      where: { id: trainingId }
    });

    if (training?.badgeId) {
      // Award the badge if they don't have it yet
      await prisma.userBadge.upsert({
        where: {
          userId_badgeId: {
            userId: session.user.id,
            badgeId: training.badgeId
          }
        },
        update: {}, // Already has it
        create: {
          userId: session.user.id,
          badgeId: training.badgeId
        }
      });
    }

    return NextResponse.json({ success: true, progress });

  } catch (error) {
    console.error("Complete Training Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
