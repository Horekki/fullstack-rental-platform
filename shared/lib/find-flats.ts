

import { prisma } from "@/prisma/prisma-client";

export interface GetSearchParams {
    repairs?: string;
    roomFrom?: string;
    roomTo?: string;
    priceFrom?: string;
    priceTo?: string;
    facilities?: string;
}

const DEFAULT_MIN_PRICE = 0;
const DEFAULT_MAX_PRICE = 5000;

const DEFAULT_MIN_ROOMS = 1;
const DEFAULT_MAX_ROOMS = 4;

export const findFlats = async (params: GetSearchParams) => {

    const repairs = params.repairs?.split(',').map(Number);
    const facilitiesIdArr = params.facilities?.split(',').map(Number);

    const minPrice = Number(params.priceFrom) || DEFAULT_MIN_PRICE;
    const maxPrice = Number(params.priceTo) || DEFAULT_MAX_PRICE;

    const minRooms = Number(params.roomFrom) || DEFAULT_MIN_ROOMS;
    const maxRooms = Number(params.roomTo) || DEFAULT_MAX_ROOMS;

    const categories = await prisma.category.findMany({
        include: {
            flats: {
                orderBy: {
                    id: 'desc',
                },
                where: {
                    AND: [
                        {
                            price: {
                                gte: minPrice,
                                lte: maxPrice,
                            },
                        },
                        {
                            rooms: {
                                gte: minRooms,
                                lte: maxRooms,
                            },
                        },
                        {
                            repairs: {
                                in: repairs,
                            },
                        },
                        {
                            AND: facilitiesIdArr?.map(facilityId => ({
                                facilities: {
                                    some: {
                                        id: facilityId,
                                    },
                                },
                            })),
                        },
                    ],
                },
                include: {
                    facilities: true,
                },
            },
        },
    });

    return categories;
}
