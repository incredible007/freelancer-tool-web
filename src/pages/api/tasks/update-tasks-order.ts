import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateTaskDto} from "@/data/dto/task/update-task.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateTaskDto[] | undefined = req.body.dto

    const data = await prisma.$transaction([
        ...dto?.map(i => (
            prisma.tasks.update({
                where: {
                    id: i.id
                },
                data: {
                    order: i.order
                },
                include: {
                    subTasks: true,
                }
            })
        )) ?? []
    ])

    res
        .status(200)
        .json(data)
}