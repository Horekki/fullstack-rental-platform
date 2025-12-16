import { facilities } from './../../../prisma/constants';
import { Facility, Flat, Liked, LikedItem } from "@prisma/client";

// Тип для отдельного элемента "LikedItem"
export type LikedItemDTO = LikedItem & {
    flat: Flat;          // Детали квартиры
    facilities: Facility[];  // Список удобств
}

// Интерфейс для ответа от API
export interface LikedDTO extends Liked {
    items: LikedItemDTO[];  // Массив объектов LikedItemDTO
    // totalAmount: number;  // Если это нужно, можно раскомментировать
}

export interface CreateLikedItemValues {
    flatId: number;
    facilities?: number[];
}