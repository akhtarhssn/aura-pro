import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@supabase/supabase-js";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// UPDATE PROJECT
export async function PATCH(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    // AUTH
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // BODY
    const body = await req.json();

    // UPDATE
    const project = await prisma.project.update({
      where: {
        id,
      },
      data: {
        title: body.title,
        slug: body.slug,
        description: body.description,
        thumbnail: body.thumbnail,
        featured: body.featured,
        published: body.published,
      },
    });

    // ACTIVITY LOG
    await prisma.activityLog.create({
      data: {
        action: `Updated project ${project.title}`,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update project",
      },
      {
        status: 500,
      },
    );
  }
}

// DELETE PROJECT
export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    // AUTH
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // DELETE
    const project = await prisma.project.delete({
      where: {
        id,
      },
    });

    // ACTIVITY LOG
    await prisma.activityLog.create({
      data: {
        action: `Deleted project ${project.title}`,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to delete project",
      },
      {
        status: 500,
      },
    );
  }
}
