import { ChooseFlatModal } from "@/shared/components/shared";
import { prisma } from "@/prisma/prisma-client";
import { notFound } from "next/navigation";

// export default async function FlatPage({ params: { id } }: { params: { id: string } }) {
export default async function FlatModalPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const flat = await prisma.flat.findFirst({
        where: {
            id: Number(id)
        },
        include: {
            facilities: true,
        }
    });

    if (!flat) {
        return notFound();
    }


    return <ChooseFlatModal flat={flat} />

}