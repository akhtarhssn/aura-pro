import { prisma } from "@/lib/prisma";
import { createServerSupabase } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // AUTH CHECK
    const supabase = await createServerSupabase();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    // FETCH DATA
    const metrics = await prisma.siteMetric.findFirst();

    const projects = await prisma.project.count({
      where: {
        published: true,
      },
    });

    const recentActivity = await prisma.activityLog.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
    });

    return NextResponse.json({
      metrics,
      projects,
      recentActivity,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch dashboard data",
      },
      {
        status: 500,
      },
    );
  }
}
