import { prisma } from "./prisma-client";
import { hashSync } from 'bcrypt';
import { categories, facilities } from "./constants";

const randomNumber = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min) * 10 + min * 10) / 10;
}



async function up() {
    await prisma.user.createMany({
        data: [
            {
                fullName: "User Test",
                email: "user@test.ru",
                password: hashSync("111111", 10),
                role: "USER",
                verified: new Date(),
            },
            {
                fullName: "Admin Admin",
                email: "admin@test.ru",
                password: hashSync("111111", 10),
                verified: new Date(),
                role: "ADMIN",
            }
        ]
    });

    await prisma.category.createMany({
        data: categories,
    });

    await prisma.facility.createMany({
        data: facilities,
    })

    const flat1 = await prisma.flat.create({
        data: {
            name: 'Многокомнатрая избушка',
            imageUrl: 'https://avatars.mds.yandex.net/i?id=dfa66914531b1f425d25a542eab460a2_l-4589571-images-thumbs&n=13',
            price: 1000,

            rooms: 4,
            repairs: 2,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Москва, ул. Ленина, д. 10, кв. 1',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(0, 7),
            }
        },
    })

    const flat2 = await prisma.flat.create({
        data: {
            name: 'Маленький домик',
            imageUrl: 'https://avatars.mds.yandex.net/i?id=7b86a4360c484eeb5ef448d8cb0b26736712c7ac-9152778-images-thumbs&n=13',
            price: 5000,

            rooms: 3,
            repairs: 3,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Минск, ул. Ленина, д. 15, кв. 2',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(3, 8),
            }
        },
    })

    const flat3 = await prisma.flat.create({
        data: {
            name: 'Квартира для студентов',
            imageUrl: 'https://p0.zoon.ru/preview/Y67QOqIfvTHDUU5z_ixxrA/2400x1500x75/1/e/b/original_540fb64640c088c9138cb49b_56f29bc260b39.jpg',
            price: 300,

            rooms: 2,
            repairs: 1,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Питер, ул. Ленина, д. 100, кв. 6',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(4, 6),
            }
        },
    })

    const flat4 = await prisma.flat.create({
        data: {
            name: 'Домик на дереве',
            imageUrl: 'https://i.pinimg.com/originals/03/33/8c/03338c8c6fcb6fc4f03aad00ed5077ed.jpg',
            price: 4500,

            rooms: 3,
            repairs: 1,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Питер, ул. Ленина, д. 100, кв. 6',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(7, 13),
                // connect: [{id: 1}, {id: 2}],
            }
        },
    })

    const flat5 = await prisma.flat.create({
        data: {
            name: 'Квартира Даника',
            imageUrl: 'https://i.ytimg.com/vi/gQu3nXxkX2M/maxresdefault.jpg',
            price: 1500,

            rooms: 1,
            repairs: 2,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Питер, ул. Ленина, д. 100, кв. 6',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(10, 15),
                // connect: [{id: 1}, {id: 2}],
            }
        },
    })

    const flat6 = await prisma.flat.create({
        data: {
            name: 'Общежитие БГУИР',
            imageUrl: 'https://i.pinimg.com/originals/53/04/41/5304419f944ba68dd07ff394446bbcbe.jpg',
            price: 2000,
            rooms: 4,
            repairs: 3,

            description: 'Тут небольшое описание квартиры, его можно использовать где угодно, поэтому не жалейте символов и пишите его от души',
            phone: '8 (800) 555-35-35',
            address: 'г. Питер, ул. Ленина, д. 100, кв. 6',
            categoryId: 1,
            facilities: {
                connect: facilities.slice(6, 14),
                // connect: [{id: 1}, {id: 2}],
            }
        },
    })

    const flat7 = await prisma.flat.create({
        data: {
            name: 'Студия в центре',
            imageUrl: 'https://img.dmclk.ru/vitrina/owner/8a/a1/8aa16e22263240bf9092e2338cd4a870.jpg',
            price: 2500,
            rooms: 1,
            repairs: 2,
            description: 'Уютная студия в сердце города. Отличный выбор для одиночек.',
            phone: '8 (800) 555-35-35',
            address: 'г. Москва, ул. Тверская, д. 12',
            categoryId: 1,
            facilities: {
                connect: [{ id: 1 }, { id: 3 }, { id: 5 }],
            }
        },
    });
    
    const flat8 = await prisma.flat.create({
        data: {
            name: 'Классическая двухкомнатная',
            imageUrl: 'https://masterremontamsk.ru/wp-content/webp-express/webp-images/uploads/2022/07/dizainerskii-2048x1365.jpg.webp',
            price: 3500,
            rooms: 2,
            repairs: 3,
            description: 'Просторная двухкомнатная квартира с современным ремонтом.',
            phone: '8 (800) 555-35-35',
            address: 'г. Минск, ул. Советская, д. 20',
            categoryId: 1,
            facilities: {
                connect: [{ id: 2 }, { id: 4 }, { id: 6 }],
            }
        },
    });
    
    const flat9 = await prisma.flat.create({
        data: {
            name: 'Люкс с видом на реку',
            imageUrl: 'https://ekopol.ru/images/gallery-color/svetliy_pol/svetliy_pol_8.jpg',
            price: 7000,
            rooms: 3,
            repairs: 4,
            description: 'Стильный люкс с панорамным видом на реку. Идеально для семей.',
            phone: '8 (800) 555-35-35',
            address: 'г. Питер, ул. Невский, д. 50',
            categoryId: 1,
            facilities: {
                connect: [{ id: 3 }, { id: 5 }, { id: 7 }],
            }
        },
    });
    
    const flat10 = await prisma.flat.create({
        data: {
            name: 'Квартира в историческом центре',
            imageUrl: 'https://cdn1.ozone.ru/s3/multimedia-k/6447918644.jpg',
            price: 4500,
            rooms: 2,
            repairs: 2,
            description: 'Квартира в историческом здании с современными удобствами.',
            phone: '8 (800) 555-35-35',
            address: 'г. Москва, ул. Арбат, д. 15',
            categoryId: 1,
            facilities: {
                connect: [{ id: 1 }, { id: 8 }, { id: 9 }],
            }
        },
    });
    
    const flat11 = await prisma.flat.create({
        data: {
            name: 'Современная квартира',
            imageUrl: 'https://fast.shkola-remonta.com/wp-content/uploads/full.jpg',
            price: 4000,
            rooms: 2,
            repairs: 3,
            description: 'Современная квартира с высокими потолками и светлыми комнатами.',
            phone: '8 (800) 555-35-35',
            address: 'г. Казань, ул. Кремлёвская, д. 10',
            categoryId: 1,
            facilities: {
                connect: [{ id: 2 }, { id: 6 }, { id: 10 }],
            }
        },
    });
    
    const flat12 = await prisma.flat.create({
        data: {
            name: 'Квартира у моря',
            imageUrl: 'https://p0.zoon.ru/preview/Yi7tH-m1Wza7QM9os2wkDg/2400x1500x75/1/0/3/original_5c01125fa24fd9303018daad_60b1d7b8a8520.jpg',
            price: 8000,
            rooms: 4,
            repairs: 5,
            description: 'Роскошная квартира с видом на море. Идеально для отпуска.',
            phone: '8 (800) 555-35-35',
            address: 'г. Сочи, ул. Ленина, д. 1',
            categoryId: 1,
            facilities: {
                connect: [{ id: 3 }, { id: 5 }, { id: 11 }],
            }
        },
    });

    await prisma.liked.createMany({
        data: [
            {
                userId: 1,
                token: '111111',
            },
            {
                userId: 2,
                token: '222222',
            }
        ]
    })

    await prisma.likedItem.create({
        data: {
            flatId: 1,
            likedId: 1,
            facilities: {
                connect: [{ id: 1 }, { id: 2 }, { id: 3 }]
            },
        },
    })

    await prisma.likedItem.create({
        data: {
            flatId: 3,
            likedId: 1,
            facilities: {
                connect: [{ id: 1 }, { id: 2 }, { id: 3 }]
            },
        },
    })
    // await prisma.flat.createMany({
    //     data: flats,
    // })
}
async function down() {
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Facility" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Flat" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Liked" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "LikedItem" RESTART IDENTITY CASCADE`;
}
async function main() {
    try {
        await down();
        await up();
    } catch (e) {
        console.error(e);
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });


//     import { Prisma } from '@prisma/client';
// import { categories, _ingredients, products } from './constants';
// import { prisma } from './prisma-client';
// import { hashSync } from 'bcrypt';

// const randomDecimalNumber = (min: number, max: number) => {
//   return Math.floor(Math.random() * (max - min) * 10 + min * 10) / 10;
// };

// const generateProductItem = ({
//   productId,
//   pizzaType,
//   size,
// }: {
//   productId: number;
//   pizzaType?: 1 | 2;
//   size?: 20 | 30 | 40;
// }) => {
//   return {
//     productId,
//     price: randomDecimalNumber(190, 600),
//     pizzaType,
//     size,
//   } as Prisma.ProductItemUncheckedCreateInput;
// };

// async function up() {
//   await prisma.user.createMany({
//     data: [
//       {
//         fullName: 'User Test',
//         email: 'user@test.ru',
//         password: hashSync('111111', 10),
//         verified: new Date(),
//         role: 'USER',
//       },
//       {
//         fullName: 'Admin Admin',
//         email: 'admin@test.ru',
//         password: hashSync('111111', 10),
//         verified: new Date(),
//         role: 'ADMIN',
//       },
//     ],
//   });

//   await prisma.category.createMany({
//     data: categories,
//   });

//   await prisma.ingredient.createMany({
//     data: _ingredients,
//   });

//   await prisma.product.createMany({
//     data: products,
//   });

//   const pizza1 = await prisma.product.create({
//     data: {
//       name: 'Пепперони фреш',
//       imageUrl:
//         'https://media.dodostatic.net/image/r:233x233/11EE7D61304FAF5A98A6958F2BB2D260.webp',
//       categoryId: 1,
//       ingredients: {
//         connect: _ingredients.slice(0, 5),
//       },
//     },
//   });

//   const pizza2 = await prisma.product.create({
//     data: {
//       name: 'Сырная',
//       imageUrl:
//         'https://media.dodostatic.net/image/r:233x233/11EE7D610CF7E265B7C72BE5AE757CA7.webp',
//       categoryId: 1,
//       ingredients: {
//         connect: _ingredients.slice(5, 10),
//       },
//     },
//   });

//   const pizza3 = await prisma.product.create({
//     data: {
//       name: 'Чоризо фреш',
//       imageUrl:
//         'https://media.dodostatic.net/image/r:584x584/11EE7D61706D472F9A5D71EB94149304.webp',
//       categoryId: 1,
//       ingredients: {
//         connect: _ingredients.slice(10, 40),
//       },
//     },
//   });

//   await prisma.productItem.createMany({
//     data: [
//       // Пицца "Пепперони фреш"
//       generateProductItem({ productId: pizza1.id, pizzaType: 1, size: 20 }),
//       generateProductItem({ productId: pizza1.id, pizzaType: 2, size: 30 }),
//       generateProductItem({ productId: pizza1.id, pizzaType: 2, size: 40 }),

//       // Пицца "Сырная"
//       generateProductItem({ productId: pizza2.id, pizzaType: 1, size: 20 }),
//       generateProductItem({ productId: pizza2.id, pizzaType: 1, size: 30 }),
//       generateProductItem({ productId: pizza2.id, pizzaType: 1, size: 40 }),
//       generateProductItem({ productId: pizza2.id, pizzaType: 2, size: 20 }),
//       generateProductItem({ productId: pizza2.id, pizzaType: 2, size: 30 }),
//       generateProductItem({ productId: pizza2.id, pizzaType: 2, size: 40 }),

//       // Пицца "Чоризо фреш"
//       generateProductItem({ productId: pizza3.id, pizzaType: 1, size: 20 }),
//       generateProductItem({ productId: pizza3.id, pizzaType: 2, size: 30 }),
//       generateProductItem({ productId: pizza3.id, pizzaType: 2, size: 40 }),

//       // Остальные продукты
//       generateProductItem({ productId: 1 }),
//       generateProductItem({ productId: 2 }),
//       generateProductItem({ productId: 3 }),
//       generateProductItem({ productId: 4 }),
//       generateProductItem({ productId: 5 }),
//       generateProductItem({ productId: 6 }),
//       generateProductItem({ productId: 7 }),
//       generateProductItem({ productId: 8 }),
//       generateProductItem({ productId: 9 }),
//       generateProductItem({ productId: 10 }),
//       generateProductItem({ productId: 11 }),
//       generateProductItem({ productId: 12 }),
//       generateProductItem({ productId: 13 }),
//       generateProductItem({ productId: 14 }),
//       generateProductItem({ productId: 15 }),
//       generateProductItem({ productId: 16 }),
//       generateProductItem({ productId: 17 }),
//     ],
//   });

//   await prisma.cart.createMany({
//     data: [
//       {
//         userId: 1,
//         totalAmount: 0,
//         token: '11111',
//       },
//       {
//         userId: 2,
//         totalAmount: 0,
//         token: '222222',
//       },
//     ],
//   });

//   await prisma.cartItem.create({
//     data: {
//       productItemId: 1,
//       cartId: 1,
//       quantity: 2,
//       ingredients: {
//         connect: [{ id: 1 }, { id: 2 }, { id: 3 }],
//       },
//     },
//   });

//   await prisma.story.createMany({
//     data: [
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/xep/xzh/zmc/cr4gcw0aselwvf628pbmj3j/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=3101815496',
//       },
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/km2/9gf/jrn/sb7ls1yj9fe5bwvuwgym73e/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=3074015640',
//       },
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/quw/acz/zf5/zu37vankpngyccqvgzbohj1/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=1336215020',
//       },
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/7oc/5nf/ipn/oznceu2ywv82tdlnpwriyrq/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=38903958',
//       },
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/q0t/flg/0ph/xt67uw7kgqe9bag7spwkkyw/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=2941222737',
//       },
//       {
//         previewImageUrl:
//           'https://cdn.inappstory.ru/story/lza/rsp/2gc/xrar8zdspl4saq4uajmso38/custom_cover/logo-350x440.webp?k=IgAAAAAAAAAE&v=4207486284',
//       },
//     ],
//   });

//   await prisma.storyItem.createMany({
//     data: [
//       {
//         storyId: 1,
//         sourceUrl:
//           'https://cdn.inappstory.ru/file/dd/yj/sx/oqx9feuljibke3mknab7ilb35t.webp?k=IgAAAAAAAAAE',
//       },
//       {
//         storyId: 1,
//         sourceUrl:
//           'https://cdn.inappstory.ru/file/jv/sb/fh/io7c5zarojdm7eus0trn7czdet.webp?k=IgAAAAAAAAAE',
//       },
//       {
//         storyId: 1,
//         sourceUrl:
//           'https://cdn.inappstory.ru/file/ts/p9/vq/zktyxdxnjqbzufonxd8ffk44cb.webp?k=IgAAAAAAAAAE',
//       },
//       {
//         storyId: 1,
//         sourceUrl:
//           'https://cdn.inappstory.ru/file/ur/uq/le/9ufzwtpdjeekidqq04alfnxvu2.webp?k=IgAAAAAAAAAE',
//       },
//       {
//         storyId: 1,
//         sourceUrl:
//           'https://cdn.inappstory.ru/file/sy/vl/c7/uyqzmdojadcbw7o0a35ojxlcul.webp?k=IgAAAAAAAAAE',
//       },
//     ],
//   });
// }

// async function down() {
//   await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "Cart" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "CartItem" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "Ingredient" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "Product" RESTART IDENTITY CASCADE`;
//   await prisma.$executeRaw`TRUNCATE TABLE "ProductItem" RESTART IDENTITY CASCADE`;
// }

// async function main() {
//   try {
//     await down();
//     await up();
//   } catch (e) {
//     console.error(e);
//   }
// }

// main()
//   .then(async () => {
//     await prisma.$disconnect();
//   })
//   .catch(async (e) => {
//     console.error(e);
//     await prisma.$disconnect();
//     process.exit(1);
//   });
