import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const bankDetails = await prisma.bankDetails.findMany({
        ...fetch,
        // where: {
        //     isArchive: {
        //         not: true
        //     }
        // },
        orderBy: {
            createdAt: 'desc'
        },
    })

    res
        .status(200)
        .json(bankDetails)
}