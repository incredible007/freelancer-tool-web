import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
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

    const tasks = await prisma.tasks.findMany({
        ...fetch,
        where: {
            ...filters
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            subTasks: true,
            client: true,
            offer: true,
            invoice: true,
            lead: true,
            orderModel: true
        }
    })

    res
        .status(200)
        .json(tasks)
}