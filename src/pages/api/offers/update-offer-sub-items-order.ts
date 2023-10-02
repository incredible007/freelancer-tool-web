import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOfferSubItemDto[] | undefined = req.body.dto

    const data = await prisma.$transaction([
        ...dto?.map(i => (
            prisma.offerSubitems.update({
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