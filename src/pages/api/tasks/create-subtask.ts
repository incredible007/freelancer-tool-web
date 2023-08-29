import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateSubtaskDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const subtask = await prisma.subTasks.create({
        data: {
            ...dto
        },
    })

    res
        .status(200)
        .json(subtask)
}