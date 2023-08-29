import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {CreateTaskDto} from "@/data/dto/task/create-task.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateTaskDto | undefined = req.body.dto
    const leadId: number | undefined = req.body.leadId

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const task = await prisma.tasks.create({
        data: {
            ...dto,
            subTasks: {
                createMany: {
                    data: [
                        ...dto?.subTasks?.map(i => ({
                            name: i.name
                        })) ?? []
                    ]
                }
            }
        },
        include: {
            subTasks: true
        }
    })

    await prisma.leadsToTasks.create({
        data: {
            taskId: task.id,
            leadId: leadId
        }
    })

    res
        .status(200)
        .json(task)
}