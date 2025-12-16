// 'use client'

import { cn } from '@/shared/lib/utils';
import React from 'react';
// import { LikedItemDetailsImage } from './liked-item-details/liked-item-details-image';

import * as LikedItem from './liked-item-details'
import { LikedItemProps } from './liked-item-details/liked-item-details.types';
// import { CountButton } from './count-button';
import { Trash2Icon } from 'lucide-react';

interface Props extends LikedItemProps {
    onClickRemove?: () => void
    className?: string
}

export const LikedDrawerItem: React.FC<Props> = ({
    imageUrl,
    name,
    price,
    address,
    details,
    onClickRemove,
    className,

    disabled
}) => {
    return (
        <div className={cn('flex bg-white p-5 gap-6', {
            'opacity-50 pointer-events-none': disabled,
        }, className)}>
            <LikedItem.Image src={imageUrl} />

            <div className='flex-1'>
                <LikedItem.Info address={address} name={name} />

                <hr className='my-3' />

                <div className='flex items-center justify-end'>
                    <div className='flex items-center gap-3'>
                        <LikedItem.Price value={price} className='mb-1' />
                        <Trash2Icon onClick={onClickRemove} className='text-gray-400 cursor-pointer hover:text-gray-600' size={16} />
                    </div>
                </div>
            </div>
        </div>
    );
};