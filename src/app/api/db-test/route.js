
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const [
      contactCount,
      trainingCount,
      pageViewCount,
      recentContacts,
      recentTrainingInquiries,
    ] = await Promise.all([
      prisma.contactMessage.count(),
      prisma.trainingInquiry.count(),
      prisma.pageView.count(),

      prisma.contactMessage.findMany({
        take: 3,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          name: true,
          status: true,
          createdAt: true,
        },
      }),

      prisma.trainingInquiry.findMany({
        take: 3,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          organization: true,
          trainingTopic: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Database connection successful!",

      counts: {
        contacts: contactCount,
        trainingInquiries: trainingCount,
        pageViews: pageViewCount,
      },

      recentContacts,
      recentTrainingInquiries,
    });
  } catch (error) {
    console.error("Database connection test failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed.",
      },
      { status: 500 }
    );
  }
}
