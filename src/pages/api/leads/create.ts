import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";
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
                            value: i.value,
                            isHidden: i.isHidden,
                            order: i.order,
                            customFieldTemplateId: i.customFieldTemplateId,
                        })) ?? []
                    ]
                }
            }
        },
        include: {
            offers: true,
            contacts: true,
            stage: true,
            customFieldValues: true
        }
    })

    res
        .status(200)
        .json(lead)
}