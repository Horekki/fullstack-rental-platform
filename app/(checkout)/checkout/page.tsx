'use client';
import { CheckoutItem, Container, Title, WhiteBlock } from "@/shared/components/shared";
import { useLiked } from "@/shared/hooks";

export default function CheckoutPage() {
    const { items, removeLikedItem, loading } = useLiked();
    return (
        <Container className="mt-10">
            <Title text='Избранное' className="font-extrabold mb-8 text-[36px]" />

            <WhiteBlock title='Список квартир' className="">
                <div className="flex flex-col gap-7">
                    {items.map((item) => (
                        <CheckoutItem
                            key={item.id}
                            id={item.id}
                            imageUrl={item.imageUrl}
                            name={item.name}
                            price={item.price}
                            address={item.address}
                            onClickRemove={() => removeLikedItem(item.id)}
                            disabled={item.disabled}
                        />
                    ))}
                </div>
            </WhiteBlock>
        </Container>
    );
}