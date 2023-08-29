import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {UpdateSubtaskDto} from "@/data/dto/task/update-subtask.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateSubtaskDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const subtask = await prisma.subTasks.update({
        where: {
            id: dto?.id
        },
        data: {
            ...dto
        },
    })

    res
        .status(200)
        .json(subtask)
}