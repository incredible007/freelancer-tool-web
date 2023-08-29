import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";
import {tmpdir} from "os";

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
            }
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            // client: true,
            offerServiceTasks: {
                include: {
                    offerServiceSubtasks: true
                }
            },
            // lead: true
            leadsToOffers: {
                include: {
                    lead: true
                }
            },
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