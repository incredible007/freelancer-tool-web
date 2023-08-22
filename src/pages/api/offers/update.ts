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
            client: true,
            offerServiceTasks: true,
            lead: true
        }
    })

    res
        .status(200)
        .json(offer)
}