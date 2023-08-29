import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const comments = await prisma.leadComments.findMany({
        ...fetch,
        where: {
            leadId: Number(req.query.leadId)
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            comment: true
        }
    })

    const mapped = comments.map(i => i.comment)

    res
        .status(200)
        .json(mapped)
}