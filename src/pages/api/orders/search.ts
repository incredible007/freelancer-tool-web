import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const orders = await prisma.orders.findMany({
        ...fetch,
        where: {
            // isArchive: {
            //     not: true
            // }
            name: {
                contains: String(req.query.searchValue),
                mode: 'insensitive'
            }
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            client: true,
            offer: true
        }
    })

    res
        .status(200)
        .json(orders)
}