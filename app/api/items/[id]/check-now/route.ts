import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { addToQueue } from "@/lib/queue";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const { id } = await params;

  const item = await db.trackedItem.findUnique({ 
    where: { id: id, userId: session.user.id as string } 
  });

  if (!item) return new NextResponse("Not Found", { status: 404 });

  const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000);
  if (item.lastCheckedAt > fiveMinsAgo) {
     return new NextResponse("Wait before checking again", { status: 429 });
  }

  await addToQueue(item.id, item.url);

  return NextResponse.json({ success: true });
}