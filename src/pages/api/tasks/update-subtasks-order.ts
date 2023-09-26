import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateSubtaskDto[] | undefined = req.body.dto

    const data = await prisma.$transaction([
        ...dto?.map(i => (
            prisma.subTasks.update({
                where: {
                    id: i.id
                },
                data: {
                    order: i.order
                },
            })
        )) ?? []
    ])

    res
        .status(200)
        .json(data)
}