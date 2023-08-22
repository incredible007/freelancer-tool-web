import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {FetchDto} from "@/data/dto/fetch.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: FetchDto | undefined = req.body.fetch

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const templates = await prisma.taskTemplates.findMany({
        ...dto,
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            subtaskTemplates: true
        }
    })

    res
        .status(200)
        .json(templates)
}