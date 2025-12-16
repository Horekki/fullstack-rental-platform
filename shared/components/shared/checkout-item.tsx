'use client'

import React from 'react';
import { cn } from '@/shared/lib/utils';
import { X } from 'lucide-react';
import { LikedItemProps } from "./liked-item-details/liked-item-details.types"
import * as LikedItemDetails from './liked-item-details';

interface Props extends LikedItemProps {
    onClickRemove?: () => void;
    className?: string;
}

export const CheckoutItem: React.FC<Props> = ({
    imageUrl,
    name,
    price,
    address,
    onClickRemove,
    className,
    disabled
}) => {
    return (
        <div className={cn('flex items-center justify-between', {
            'opacity-50 pointer-events-none': disabled,
        }, className)}>
            <div className='flex items-center gap-5 flex-1'>
                <LikedItemDetails.Image src={imageUrl} className='w-[250px] h-[140px] rounded-xl' />
                <LikedItemDetails.Info
                    name={name}
                    address={address}
                    nameClassName='text-3xl'
                    addressClassName='text-lg w-[90%]'
                />
            </div>

            <LikedItemDetails.Price value={price} className='text-xl' />

            <div className='flex items-center gap-5 ml-20'>
                <button onClick={onClickRemove}>
                    <X className='text-gray-400 cursor-pointer hover:text-gray-600' />
                </button>
            </div>
        </div>
    );
}