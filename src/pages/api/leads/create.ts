import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {FieldTypes} from "@/data/enums/field-types";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateLeadDto | undefined = req.body

    const stage = await prisma.stages.findFirst({
        where: {
            stageType: 'LEAD'
        },
        orderBy: {
            order: 'asc'
        }
    })

    const lead = await prisma.leads.create({
        data: {
            stageId: dto?.stageId ?? stage?.id,
            customFieldValues: {
                createMany: {
                    data: [
                        ...dto?.customFieldValues.map(i => ({
                            fieldType: i.fieldType,
                            name: i.name,
                            value: i.fieldType === FieldTypes.ENUM_TYPE ? i.selectedEnumValues : i.value,
                            isHidden: i.isHidden,
                            order: i.order,
                            customFieldTemplateId: i.customFieldTemplateId,
                            isSingleSelectEnum: i.isSingleSelectEnum
                        })) ?? []
                    ]
                }
            },

        },
        include: {
            stage: true,
            customFieldValues: true
        }
    })

    res
        .status(200)
        .json(lead)
}