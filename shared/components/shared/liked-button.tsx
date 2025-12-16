'use client'

import { cn } from '@/shared/lib/utils';
import React from 'react';
import { Button } from '../ui';
import { ArrowRight, Heart } from 'lucide-react';
import { LikedDrawer } from './liked-drawer';
import { useLikedStore } from '@/shared/store';
// import { useLikedStore } from '@/shared/store';

interface Props {
    className?: string
}

export const LikedButton: React.FC<Props> = ({ className }) => {
    const items = useLikedStore((state) => state.items);
    const loading = useLikedStore((state) => state.loading);
    return (
        <LikedDrawer>
            <Button loading={loading} className={cn('group relative', { 'w-[60px]': loading }, className)}>
                <div className='flex items-center gap-1 transition duration-300 group-hover:opacity-0'>
                    <Heart size={16} className='relative' strokeWidth={2} />
                    <b>{items.length}</b>
                </div>
                <ArrowRight
                    size={20}
                    className='absolute right-5 transition duration-300 translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0' />
            </Button>
        </LikedDrawer>
    );
};