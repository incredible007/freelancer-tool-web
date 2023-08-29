import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {UpdateOfferDto} from "@/data/dto/offer/update-offer.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOfferDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    await prisma.$transaction([
        ...dto?.offerServiceTasks?.map(t => (
            prisma.offerServiceTasks.update({
                where: {
                    id: t.id
                },
                data: {
                    ...t,
                    offerServiceSubtasks: undefined
                }
            })
        )) ?? [],

        ...dto?.offerServiceTasks
            ?.map(i => i.offerServiceSubtasks ?? [])
            .flat()
            .map(s => (
            prisma.offerServiceSubtasks.update({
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
            offerServiceTasks: undefined
        },
        include: {
            offerServiceTasks: true,
            leadsToOffers: {
                include: {
                    lead: true
                }
            },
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