import { prisma } from "@/prisma/prisma-client";

export const findOrCreateLiked = async (token: string) => {
    let userLiked = await prisma.liked.findFirst({
        where: {
            token,
        }
    });

    if (!userLiked) {
        userLiked = await prisma.liked.create({
            data: {
                token,
            },
        })
    }

    return userLiked;
}