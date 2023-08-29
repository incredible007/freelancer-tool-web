import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const offers = await prisma.offers.findMany({
        where: {
            name: {
                contains: String(req.query.searchValue),
                mode: 'insensitive'
            }
        },
        take: 20,
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            leadsToOffers: {
                include: {
                    lead: true
                }
            },
            offerServiceTasks: true
        }
    })

    const mapped = offers.map(i => ({
        ...i,
        lead: i.leadsToOffers.at(0)?.lead
    }))

    res
        .status(200)
        .json(mapped)
}