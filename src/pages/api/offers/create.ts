import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const newOffer = await prisma.offers.create({
        data: {
            ...dto,
            offerServiceTasks: undefined
        },
    })

    await prisma.$transaction([
        ...dto?.offerServiceTasks?.map(t => (
            prisma.offerServiceTasks.create({
                data: {
                    ...t,
                    offerId: newOffer.id,
                    offerServiceSubtasks: {
                        createMany: {
                            data: [
                                ...t.offerServiceSubtasks?.map(s => ({
                                    ...s
                                })) ?? []
                            ]
                        }
                    }
                }
            })
        )) ?? []
    ])

    if (dto?.leadId) {
        await prisma.leadsToOffers.create({
            data: {
                offerId: newOffer.id,
                leadId: dto.leadId
            },
        })
    }

    // todo: create clientsToOffers

    const offer = await prisma.offers.findFirst({
        where: {
            id: newOffer.id
        },
        include: {
            // client: true,
            leadsToOffers: {
                include: {
                    lead: true
                }
            },
            offerServiceTasks: {
                include: {
                    offerServiceSubtasks: true
                }
            },
            // lead: true
        }
    })

    const mapped = {
        ...offer,
        lead: offer?.leadsToOffers.at(0)?.lead
    }

    res
        .status(200)
        .json(mapped)
}