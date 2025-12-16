import React from "react";
import { useLikedStore } from "../store";
import { LikedStateItem } from "../lib/get-liked-details";
import { CreateLikedItemValues } from '../services/dto/liked.dto';

type ReturnProps = {
    removeLikedItem: (id: number) => Promise<void>;
    addLikedItem: (values: CreateLikedItemValues) => Promise<void>;
    items: LikedStateItem[];
    loading: boolean;
}

export const useLiked = (): ReturnProps => {
    const likedState = useLikedStore((state) => state);

    React.useEffect(() => {
        likedState.fetchLikedItems();
    }, []);

    return likedState;
};