import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOfferItemDto | undefined = req.body.dto

    console.log('==================')
    console.log(dto)
    console.log('==================')

    const data = await prisma.offerItems.update({
        where: {
            id: dto?.id
        },
        data: {
            price: dto?.price,
            name: dto?.name,
            description: dto?.description,
            order: dto?.order,
            timeAmountSec: dto?.timeAmountSec,
        },
        include: {
            subItems: true
        }
    })

    res
        .status(200)
        .json(data)
}