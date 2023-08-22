import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: number[] | undefined = req.body.templatesId

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    await prisma.$transaction([
        prisma.subtaskTemplates.deleteMany({
            where: {
                taskTemplateId: {
                    in: dto
                }
            },
        }),
        prisma.taskTemplates.deleteMany({
            where: {
                id: {
                    in: dto
                }
            },
        }),
    ])

    res
        .status(200)
        .json({})
}