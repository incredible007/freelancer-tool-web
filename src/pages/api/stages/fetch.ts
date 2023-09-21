import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {FetchDto} from "@/data/dto/fetch.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const stages = await prisma.stages.findMany({
        // ...fetch,
    })

    res
        .status(200)
        .json(stages)
}