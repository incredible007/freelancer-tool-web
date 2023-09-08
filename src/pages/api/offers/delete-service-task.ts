import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {

    await prisma.$transaction([
        prisma.offerSubitems.deleteMany({
            where: {
                itemId: Number(req.query.serviceId)
            }
        }),
        prisma.offerItems.delete({
            where: {
                id: Number(req.query.serviceId)
            },
        }),
    ])

    res
        .status(200)
        .json({})
}