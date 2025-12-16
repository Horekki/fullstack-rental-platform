import { prisma } from "@/prisma/prisma-client";
import { NextRequest, NextResponse } from "next/server";
import crypto from 'crypto';
import { findOrCreateLiked } from "@/shared/lib/find-or-create-liked";
import { CreateLikedItemValues } from "@/shared/services/dto/liked.dto";
import { updateLiked } from "@/shared/lib/update-liked";

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get('likedToken')?.value;

        if (!token) {
            return NextResponse.json({ totalAmount: 0, items: [] });
        }

        const userLiked = await prisma.liked.findMany({
            where: {
                token,
            },
            include: {
                items: {
                    orderBy: {
                        createdAt: 'desc',
                    },
                    include: {
                        flat: true,
                        facilities: true,
                    },
                },
            }
        })

        return NextResponse.json(userLiked);
    } catch (error) {
        console.error(error);
    }
}

export async function POST(req: NextRequest) {
    try {
        let token = req.cookies.get('likedToken')?.value;

        if (!token) {
            token = crypto.randomUUID();
        }

        const userLiked = await findOrCreateLiked(token);

        const data = (await req.json()) as CreateLikedItemValues;

        const findLikedItem = await prisma.likedItem.findFirst({
            where: {
                likedId: userLiked.id,
                flatId: data.flatId,
                facilities: { every: { id: { in: data.facilities } } },
            },
        });


        if (!findLikedItem) {

            await prisma.likedItem.create({
                data: {
                    likedId: userLiked.id,
                    flatId: data.flatId,
                    facilities: { connect: data.facilities?.map((id) => ({ id })) },
                },
            });
        }

        const updatedUserLiked = await updateLiked(token);
        const resp = NextResponse.json(updatedUserLiked);
        resp.cookies.set('likedToken', token);
        return resp;

    } catch (error) {
        console.log('[LIKED_POST] Server error', error);
        return NextResponse.json({ message: 'Не удалось создать избранное' }, { status: 500 });
    }
}