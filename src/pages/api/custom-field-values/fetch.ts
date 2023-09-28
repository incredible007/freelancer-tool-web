import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const data = await prisma.customFieldValues.findMany({
        ...fetch,
        orderBy: {
            id: 'asc'
        }
    })

    res
        .status(200)
        .json(data)
}