'use client'

import { cn } from '@/shared/lib/utils';
import React from 'react';
import { Title } from './title';
import { Button } from '../ui';
import { Facility } from '@prisma/client';
import { Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Props {
    id: number;
    imageUrl: string;
    name: string;
    description: string;
    facilities: Facility[];
    rooms: number;
    address: string;
    onAddFlat: VoidFunction;
    loading?: boolean;
    // onClickViewDetails?: VoidFunction;
    className?: string;
}

export const ChooseFlatForm: React.FC<Props> = ({
    id,
    imageUrl,
    name,
    description,
    facilities,
    rooms,
    address,
    onAddFlat,
    loading,
    // onClickViewDetails,
    className,
}) => {

    const router = useRouter();
    const handleViewFlatPage = () => {

        router.push(`/flats/${id}`); // Переход на страницу товара
    };

    return <div className={cn('flex flex-1', className)}>
        {/* <FlatImage imageUrl={imageUrl} /> */}
        <div className='flex items-center justify-center flex-1 relative w-full'>
            <img
                src={imageUrl}
                alt={name}
                className='relative left-2 top-2 transition-all z-10 duration-300 w-[500px] h-[300px] object-cover'
            />
        </div>

        <div className='w-[490px] bg-[#f7f6f5] p-7'>
            <Title text={name} size='md' className='font-extrabold mb-1' />

            <p className='text-gray-400 line-clamp-7'>{description}</p>

            {facilities.length > 0 && (
                <p className="text-gray-500 mt-4">
                    <span className="font-bold">Удобства: </span>
                    {facilities.map((facility) => facility.name.toLowerCase()).join(', ')}.
                </p>
            )}

            <p className="text-gray-500 mt-4">
                <span className="font-bold">Количество комнат: </span>
                {rooms}
            </p>
            <p className="text-gray-500 mt-4">
                <span className="font-bold">Адрес: </span>
                {address}
            </p>

            <div className='flex justify-between mt-7 mb-3 gap-2'>
                <Button
                    className='h-[55px] px-10 text-base rounded-[18px] w-full'
                    onClick={handleViewFlatPage}
                >
                    Посмотреть страницу квартиры
                </Button>
                <Button
                    loading={loading}
                    onClick={onAddFlat}
                    className='group relative p-5 h-[55px]'>
                    <div className='flex items-center gap-1 transition duration-300 group-hover:scale-125'>
                        <Heart size={20} className='relative' strokeWidth={2} />
                    </div>
                    {/* <div className='flex items-center gap-1 transition duration-300 group-focus:opacity-0'>
                        <Heart size={20} className='relative' strokeWidth={2} />
                    </div>
                    <Check className='absolute transition duration-300 opacity-0 group-focus:opacity-100' /> */}
                </Button>
            </div>

        </div>
    </div>
};