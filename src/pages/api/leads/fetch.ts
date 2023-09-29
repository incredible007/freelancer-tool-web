import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const columnTemplates = await prisma.tableConstructors.findMany({
        where: {
            tableType: 'MAIN_LEADS'
        }
    })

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
            stage: true,
            customFieldValues: {
                where: {
                    customFieldTemplateId: {
                        in: [
                            ...columnTemplates
                                .map(i => i.customFieldTemplateId)
                                .filter(i => i !== undefined && i !== null && i) as number[]
                        ]
                    }
                }
            }
        }
    })

    res
        .status(200)
        .json(leads)
}