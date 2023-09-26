import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateOfferDto} from "@/data/dto/offer/update-offer.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOfferDto | undefined = req.body

    await prisma.$transaction([
        ...dto?.offerServiceTasks?.map(t => (
            prisma.offerItems.update({
                where: {
                    id: t.id
                },
                data: {
                    ...t,
                    subItems: undefined
                }
            })
        )) ?? [],

        ...dto?.offerServiceTasks
            ?.map(i => i.offerServiceSubtasks ?? [])
            .flat()
            .map(s => (
            prisma.offerSubitems.update({
                where: {
                    id: s.id
                },
                data: {
                    ...s,
                }
            })
        )) ?? [],
    ])

    const offer = await prisma.offers.update({
        where: {
            id: dto?.id
        },
        data: {
            ...dto,
            items: undefined
        },
        include: {
            items: true,
            lead: true,
            stage: true
        }
    })

    res
        .status(200)
        .json(offer)
}