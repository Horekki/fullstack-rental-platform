import { prisma } from '@/prisma/prisma-client';

export const updateLiked = async (token: string) => {
    const userLiked = await prisma.liked.findFirst({
        where: { token },
        include: { items: true },
    });

    if (!userLiked) {
        return null;
    }

    const updatedLiked = await prisma.liked.update({
        where: { id: userLiked.id },
        data: {
            items: {
                set: userLiked.items.filter(item => item), // Обновляем список
            },
        },
    });

    return updatedLiked;
};
