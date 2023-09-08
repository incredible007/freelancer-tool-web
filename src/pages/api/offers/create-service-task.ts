import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferItemDto | undefined = req.body.dto

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const task = await prisma.offerItems.create({
        data: {
            ...dto,
            // offerId: Number(req.query.offerId),
            subItems: {
                createMany: {
                    data: [
                        ...dto?.subItems?.map(s => ({
                            name: s.name
                        })) ?? []
                    ]
                }
            }
        },
        include: {
            subItems: true
        }
    })

    res
        .status(200)
        .json(task)
}