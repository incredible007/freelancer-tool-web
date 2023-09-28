import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const leads = await prisma.leads.findMany({
        ...fetch,
        where: {
            isArchive: {
                not: true
            }
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            offers: {
                where: {
                    NOT: {
                        isArchive: true
                    }
                },
                take: 10
            },
            tasks: {
                include: {
                    subTasks: true
                },
                take: 10
            },
            stage: true,
            customFieldValues: true
        }
    })


    res
        .status(200)
        .json(leads)
}