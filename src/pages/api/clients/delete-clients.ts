import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: number[] | undefined = req.body.clientIds

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    await prisma.clients.updateMany({
        where: {
            id: {
                in: dto
            }
        },
        data: {
            isArchive: true
        }
    })

    res
        .status(200)
        .json({})
}