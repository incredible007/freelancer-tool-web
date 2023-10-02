import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateOfferItemDto} from "@/data/dto/offer/update-offer-item.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOfferItemDto[] | undefined = req.body.dto

    const data = await prisma.$transaction([
        ...dto?.map(i => (
            prisma.offerItems.update({
                where: {
                    id: i.id
                },
                data: {
                    order: i.order
                },
            })
        )) ?? []
    ])

    res
        .status(200)
        .json(data)
}