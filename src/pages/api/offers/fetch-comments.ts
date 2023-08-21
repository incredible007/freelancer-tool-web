import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const comments = await prisma.offerComments.findMany({
        ...fetch,
        where: {
            offerId: Number(req.query.leadId)
        },
        orderBy: {
            createdAt: 'desc'
        },
    })

    res
        .status(200)
        .json(comments)
}