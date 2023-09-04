import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const offers = await prisma.offers.findMany({
        ...fetch,
        where: {
            isArchive: {
                not: true
            },
            leadId: req.body.leadId
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            client: true,
            offerServiceTasks: {
                include: {
                    offerServiceSubtasks: true
                }
            },
            lead: true,
        }
    })

    res
        .status(200)
        .json(offers)
}