import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const leads = await prisma.leads.findMany({
        where: {
            name: {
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
        .json(leads)
}