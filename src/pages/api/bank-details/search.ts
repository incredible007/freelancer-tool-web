import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const bankDetails = await prisma.bankDetails.findMany({
        where: {
            bankName: {
                contains: String(req.query.searchValue),
                mode: 'insensitive'
            }
        },
        take: 20,
        orderBy: {
            createdAt: 'desc'
        }
    })

    res
        .status(200)
        .json(bankDetails)
}