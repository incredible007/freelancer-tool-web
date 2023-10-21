import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import { v4 as uuidv4 } from 'uuid';
import {makeId, makeNumberId} from "@/utils/make-id";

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

    const now = new Date()
    const threeWeeks = now.getTime() + 3 * 7 * 24 * 60 * 60 * 1000

    const newOffer = await prisma.offers.create({
        data: {
            ...dto,
            stageId: dto?.stageId ?? stage?.id,
            uuid: uuidv4(),
            offerNumber: makeId(5).toUpperCase(),
            specialExpiredAt: dto?.specialExpiredAt ?? new Date(threeWeeks),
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