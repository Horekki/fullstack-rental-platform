'use client'

import { Dialog, DialogContent, DialogTitle } from '@/shared/components/ui/dialog';
import { cn } from '@/shared/lib/utils';
import React from 'react';
import { useRouter } from 'next/navigation';
import { FlatWithRelations } from '@/@types/prisma';
import { Description } from '@radix-ui/react-dialog';
import { FlatForm } from '../flat-form';

interface Props {
    flat: FlatWithRelations;
    className?: string
}

export const ChooseFlatModal: React.FC<Props> = ({ flat, className }) => {
    const router = useRouter();

    return (
        <Dialog open={Boolean(flat)} onOpenChange={() => router.back()}>
            <DialogContent className={cn(
                'p-0 w-[1060px] max-w-[1060px] min-h-[450px] bg-white overflow-hidden',
                className,
            )}>
                {/* Это костыль, просто на него жалуется */}
                <DialogTitle className='hidden' aria-describedby={undefined}>Выберите квартиру</DialogTitle>
                <Description className='hidden' aria-describedby={undefined}>Выберите квартиру</Description>

                {/* <Title text={flat.name} /> */}
                <FlatForm flat={flat} />
            </DialogContent>
        </Dialog>
    );
};