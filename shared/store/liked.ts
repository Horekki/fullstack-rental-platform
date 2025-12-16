import { create } from "zustand";
import { getLikedDetails } from "../lib";
import { Api } from "../services/api-client";
import { LikedStateItem } from "../lib/get-liked-details";
import { CreateLikedItemValues } from "../services/dto/liked.dto";

export interface LikedState {
    loading: boolean;
    error: boolean;
    totalAmount: number;
    items: LikedStateItem[];

    /* Получение квартир из избранного */
    fetchLikedItems: () => Promise<void>;

    /* Запрос на изменение количества квартир в избранном */
    // updateItemQuantity: (id: number, quantity: number) => Promise<void>;

    /* Запрос на добавление квартиры в избранное */
    addLikedItem: (values: any) => Promise<void>;

    /* Запрос на даление квартиры из избранного */
    removeLikedItem: (id: number) => Promise<void>;
}

export const useLikedStore = create<LikedState>((set, get) => ({
    items: [],
    error: false,
    loading: true,
    totalAmount: 0,

    fetchLikedItems: async () => {
        try {
            set({ loading: true, error: false });
            const data = await Api.liked.getLiked();
            set(getLikedDetails(data)); // Обработка данных с использованием getLikedDetails
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },


    removeLikedItem: async (id: number) => {
        try {
            set(state => ({
                loading: true,
                error: false,
                items: state.items.map((item) => (item.id === id ? { ...item, disabled: true } : item)),
            }));
            await Api.liked.removeLiked(id);
            await get().fetchLikedItems(); // Перезагрузка данных после удаления
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set(state => ({
                loading: false,
                items: state.items.map((item) => ({ ...item, disabled: false })),
            }));
        }
    },

    // updateItemQuantity: async (id: number, quantity: number) => { },
    addLikedItem: async (values: CreateLikedItemValues) => {
        try {
            set({ loading: true, error: false });
            await Api.liked.addLikedItem(values);
            await get().fetchLikedItems(); // Перезагрузка данных после удаления
        } catch (error) {
            console.error(error);
            set({ error: true });
        } finally {
            set({ loading: false });
        }
    },
}));
