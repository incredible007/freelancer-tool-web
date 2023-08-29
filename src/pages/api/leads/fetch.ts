import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const leads = await prisma.leads.findMany({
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
            leadsToOffers: {
                include: {
                    offer: {
                        where: {
                            NOT: {
                                isArchive: true
                            }
                        },
                    }
                }
            },
            leadsToTasks: {
                include: {
                    task: true
                }
            },
            contacts: true
        }
    })

    const mapped = leads.map(i => ({
        ...i,
        offers: i.leadsToOffers.map(o => o.offer),
    }))

    res
        .status(200)
        .json(mapped)
}