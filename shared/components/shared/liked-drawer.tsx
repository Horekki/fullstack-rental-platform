'use client'

import React, { use } from 'react';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/components/ui/sheet'
import Link from 'next/link';
import { Button } from '../ui';
import { ArrowLeft, ArrowRight, Router } from 'lucide-react';
import { LikedDrawerItem } from './liked-drawer-item';
import { getLikedItemDetails } from '@/shared/lib';
import Image from 'next/image';
import { Title } from './title';
import { cn } from '@/shared/lib/utils';
import { useLiked } from '@/shared/hooks';

export const LikedDrawer: React.FC<React.PropsWithChildren> = ({ children }) => {

  const { items, removeLikedItem } = useLiked();
  const [redirecting, setRedirecting] = React.useState(false);

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>

      <SheetContent className='flex flex-col justify-between pb-0 bg-[#F4F1EE]'>
        <div className={cn('flex flex-col h-full', !items.length && 'justify-center pb-20')}>
          {items.length > 0 && (
            <SheetHeader>
              <SheetTitle>
                В избранном <span className='font-bold'>{items.length} квартиры</span>
              </SheetTitle>
            </SheetHeader>
          )}

          {
            !items.length && (
              <div className='flex flex-col items-center justify-center w-72 mx-auto'>
                <Image src={'/assets/images/empty-box.png'} width={120} height={120} alt='Empty liked' />
                <Title size='sm' text='В избранном нет квартир' className='text-center font-bold my-2' />
                <p className='text-center text-neutral-500 mb-5'>
                  Добавьте хотя бы одну квартиру, чтобы они отображались здесь
                </p>
                <SheetClose>
                  <Button className='w-56 h-12 text-base' size='lg'>
                    <ArrowLeft className='w-5 mr-2' />
                    Вернуться назад
                  </Button>
                </SheetClose>
              </div>
            )
          }

          {/* Items */}
          {items.length > 0 && (
            <>
              <div className='-mx-6 mt-5 overflow-auto flex-1'>
                {
                  items.map((item) => (

                    <LikedDrawerItem
                      className='mb-2'
                      key={item.id}
                      id={item.id}
                      imageUrl={item.imageUrl}
                      name={item.name}
                      address={item.address}
                      price={item.price}
                      details={getLikedItemDetails(item.facilities)}
                      onClickRemove={() => removeLikedItem(item.id)}

                      disabled={item.disabled}
                    />
                  ))
                }
              </div>

              <SheetFooter className='-mx-6 bg-white p-8'>
                <div className='w-full'>
                  <div className='flex mb-4 w-full justify-center'>
                    <span className='font-bold text-lg text-neutral-500'>Посмотреть избранное</span>
                  </div>
                  <Link href='/checkout'>
                    <Button
                      onClick={() => setRedirecting(true)}
                      loading={redirecting}
                      type='submit'
                      className='w-full h-12 text-base'
                    >
                      Перейти
                      <ArrowRight className='w-5 ml-2' />
                    </Button>
                  </Link>
                </div>
              </SheetFooter>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};