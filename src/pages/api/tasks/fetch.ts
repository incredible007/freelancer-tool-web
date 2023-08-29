import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateSubtaskDto} from "@/data/dto/task/create-subtask.dto";
import {FetchDto} from "@/data/dto/fetch.dto";
import {TaskFilters} from "@/data/filters/task.filters";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: FetchDto | undefined = req.body.fetch
    const filters: TaskFilters | undefined = req.body.filters

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const tasks = await prisma.leadsToTasks.findMany({
        ...fetch,
        // orderBy: {
        //     createdAt: 'desc'
        // },
        include: {
            task: {
                where: {
                    ...filters
                },
                include: {
                    subTasks: true
                }
            }
        }
    })

    const mapped = tasks.map(i => i.task)

    res
        .status(200)
        .json(mapped)
}