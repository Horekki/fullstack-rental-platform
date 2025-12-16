import { Facility } from "@prisma/client";
import { LikedDTO, LikedItemDTO } from "../services/dto/liked.dto";

export type LikedStateItem = {
    id: number;
    name: string;
    imageUrl: string;
    price: number;
    rooms: number;
    repairs: string;
    description: string;
    phone: string;
    address: string;
    facilities: Array<{ name: string }>;

    disabled?: boolean;
};

interface ReturnProps {
    items: LikedStateItem[];
}

export const getLikedDetails = (data: any): ReturnProps => {

    const allItems = data.flatMap((likedData: LikedDTO) => {
        return likedData.items.map((item: LikedItemDTO) => {
            return {
                id: item.id,
                name: item.flat.name,
                imageUrl: item.flat.imageUrl,
                price: item.flat.price,
                rooms: item.flat.rooms,
                repairs: item.flat.repairs,
                description: item.flat.description,
                phone: item.flat.phone,
                address: item.flat.address,
                facilities: item.facilities?.map((facility: Facility) => ({
                    name: facility.name,
                })) || [],

                disabled: false,
            };
        }).filter((item) => item !== null) || [];
    }) as LikedStateItem[];

    return { items: allItems };
};

