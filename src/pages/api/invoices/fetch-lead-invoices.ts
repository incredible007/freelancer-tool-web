import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const clients = await prisma.invoices.findMany({
        ...fetch,
        where: {
            leadId: req.body.leadId,
            isArchive: {
                not: true
            }
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            lead: true,
            client: true,
            bankDetail: true,
            invoiceItems: true,
            order: true
        }
    })

    res
        .status(200)
        .json(clients)
}