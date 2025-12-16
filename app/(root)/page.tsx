import { Container, Filters, FlatsGroupList, Title, TopBar } from "@/shared/components/shared";
import { Suspense } from "react";
import { findFlats, GetSearchParams } from "@/shared/lib/find-flats";

export default async function Home({ searchParams }: { searchParams: GetSearchParams }) {
  const resolvedSearchParams = await searchParams;
  const categories = await findFlats(resolvedSearchParams);



  return <>
    <Container className="mt-10">
      <Title text="Аренда квартир" size="lg" className="font-extrabold" />
    </Container>
    <TopBar />

    <Container className="mt-10 pb-14">
      <div className="flex gap-[80px]">
        {/* Фильтрация */}
        <div className="w-[250px]">
          <Suspense>
            <Filters />
          </Suspense>
        </div>

        {/* Список товаров */}
        <div className="flex-1">
          <div className="flex flex-col gap-16">
            {
              categories.map((category) => (
                category.flats.length > 0 && (
                  <FlatsGroupList
                    key={category.id}
                    title={category.name}
                    categoryId={category.id}
                    items={category.flats}
                  />
                )
              ))
            }
          </div>
        </div>

      </div>
    </Container>
  </>;
}
