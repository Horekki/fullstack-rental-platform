import { Container, FlatForm } from "@/shared/components/shared";
import { prisma } from "@/prisma/prisma-client"
import { notFound } from "next/navigation";


// export default async function FlatPage({ params: { id } }: { params: { id: string } }) {
export default async function FlatPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const flat = await prisma.flat.findFirst({
        where: { id: Number(id) },
        include: {
            facilities: true,
            category: {
                include: {
                    flats: true,
                },
            },
        },
    });

    if (!flat) {
        return notFound();
    }

    return (
        <Container className="flex flex-col my-10">
            <FlatForm flat={flat} />
        </Container>
    );
}