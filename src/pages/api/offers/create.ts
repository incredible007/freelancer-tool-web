import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferDto | undefined = req.body

    const stage = await prisma.stages.findFirst({
        where: {
            stageType: 'OFFER'
        },
        orderBy: {
            order: 'asc'
        }
    })

    const newOffer = await prisma.offers.create({
        data: {
            ...dto,
            stageId: dto?.stageId ?? stage?.id,
            items: undefined
        },
    })

    await prisma.$transaction([
        ...dto?.items?.map(t => (
            prisma.offerItems.create({
                data: {
                    ...t,
                    offerId: newOffer.id,
                    subItems: {
                        createMany: {
                            data: [
                                ...t.subItems?.map(s => ({
                                    ...s
                                })) ?? []
                            ]
                        }
                    }
                }
            })
        )) ?? []
    ])

    const offer = await prisma.offers.findFirst({
        where: {
            id: newOffer.id
        },
        include: {
            client: true,
            items: {
                include: {
                    subItems: true
                }
            },
            lead: true
        }
    })

    res
        .status(200)
        .json(offer)
}