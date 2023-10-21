import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";
import {EntityTypes} from "@/data/enums/entity-types";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const type: EntityTypes | undefined = req.body.type

    const data = await prisma.customFieldTemplates.findMany({
        where: {
            availableEntityTypes:
                type ?
                    { has: type }
                    :
                    undefined
        },
        orderBy: {
            order: 'asc'
        },
        include: {
            customEnums: true
        }
    })

    res
        .status(200)
        .json(data)
}