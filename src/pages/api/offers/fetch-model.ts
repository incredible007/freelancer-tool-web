import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const offer = await prisma.offers.findFirst({
        where: {
            id: Number(req.query.offerId),
            isArchive: {
                not: true
            }
        },
        include: {
            _count: {
                select: {
                    tasks: true,
                    orders: true,
                    offerToInvoices: true,
                    notes: true,
                }
            },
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
        .json(offer)
}