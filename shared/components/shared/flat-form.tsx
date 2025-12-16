'use client'
import { FlatWithRelations } from '@/@types/prisma';
import { useLikedStore } from '@/shared/store';
import React from 'react';
import toast from 'react-hot-toast';
import { ChooseFlatForm } from './choose-flat-form';

interface Props {
    flat: FlatWithRelations;
}

export const FlatForm: React.FC<Props> = ({ flat }) => {
    const addLikedItem = useLikedStore((state) => state.addLikedItem);

    const loading = useLikedStore((state) => state.loading);

    const onAddFlat = async () => {
        try {
            addLikedItem({
                flatId: flat.id,
            })
            toast.success(`${flat.name} добавлена в избранное`, {
                icon: '✅',
            });
            // router.refresh();
        } catch (err) {
            toast.error('Что-то пошло не так', {
                icon: '❌',
            });
            console.error(err);
        }
    };

    return (
        <ChooseFlatForm
            id={flat.id}
            imageUrl={flat.imageUrl}
            name={flat.name}
            description={flat.description}
            facilities={flat.facilities}
            rooms={flat.rooms}
            address={flat.address}
            onAddFlat={onAddFlat}
            loading={loading}
        />
    );
};