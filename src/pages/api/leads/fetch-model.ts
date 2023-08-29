import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    console.log('==========================')
    console.log(req.query.leadId)
    console.log('==========================')

    const lead = await prisma.leads.findFirst({
        where: {
            id: Number(req.query.leadId),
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
                        include: {
                            offerServiceTasks: true
                        }
                    }
                }
            },
            leadsToTasks: {
                include: {
                    task: {
                        include: {
                            subTasks: true
                        }
                    }
                }
            },
            contacts: true
        }
    })

    const mapped = {
        ...lead,
        offers: lead?.leadsToOffers.map(o => o.offer),
        tasks: lead?.leadsToTasks.map(t => t.task)
    }

    res
        .status(200)
        .json(mapped)
}