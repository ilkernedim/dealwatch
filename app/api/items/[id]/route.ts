import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { id } = await params;

    const item = await db.trackedItem.findUnique({
      where: { id }
    });

    if (!item) {
      return new NextResponse("Not Found", { status: 404 });
    }

    if (item.userId !== session.user.id) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    await db.trackedItem.delete({
      where: { id }
    });

    return NextResponse.json({ message: "Deleted" });

  } catch (error) {
    return new NextResponse("Internal Error", { status: 500 });
  }
}