import { prisma } from "@/prisma/prisma-client";
import { updateLiked } from "@/shared/lib/update-liked";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
    try {
        const url = new URL(req.url);
        const id = url.pathname.split('/').pop();
        const token = req.cookies.get('likedToken')?.value;

        if (!token) {
            return NextResponse.json({ error: 'Liked token not found' }, { status: 400 });
        }

        const likedItem = await prisma.likedItem.findFirst({
            where: {
                id: Number(id),
            },
        });

        if (!likedItem) {
            return NextResponse.json({ error: 'Liked item not found' });
        }

        await prisma.likedItem.delete({
            where: { id: Number(id), },
        });

        const updatedLiked = await updateLiked(token);

        return NextResponse.json(updatedLiked);
    } catch (error) {
        console.error('[LIKED_DELETE] Server error:', error);
        return NextResponse.json({ message: 'Failed to delete liked item' }, { status: 500 });
    }
}
