import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateCustomFieldValueDto} from "@/data/dto/custom-field-values/update-custom-field-value.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateCustomFieldValueDto[] | undefined = req.body.dto

    const update = await prisma.$transaction([
        ...dto?.map(i => prisma.customFieldValues.update({
            where: {
                id: i.id
            },
            data: {
                order: i.order
            }
        })) ?? []
    ])

    res
        .status(200)
        .json(update)
}