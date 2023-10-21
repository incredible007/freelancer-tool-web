import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateLeadDto | undefined = req.body

    const lead = await prisma.leads.update({
        where: {
            id: dto?.id
        },
        data: {
            stageId: dto?.stageId,
            customFieldValues: {
                updateMany: [
                    ...dto?.customFieldValues?.map(i => ({
                        where: {
                            id: i.id
                        },
                        data: {
                            fieldType: i.fieldType,
                            name: i.name,
                            order: i.order,
                            value: i.value,
                            isSingleSelectEnum: i.isSingleSelectEnum,
                            isHidden: i.isHidden,
                            isRequired: i.isRequired,
                        }
                    })) ?? []
                ]
            }
        },
        include: {
            offers: {
                where: {
                    NOT: {
                        isArchive: true
                    }
                },
                include: {
                    items: true
                }
            },
            tasks: {
                include: {
                    subTasks: true
                }
            },
            contacts: true,
            stage: true,
            customFieldValues: {
                include: {
                    customEnums: true,
                    customFieldTemplate: {
                        include: {
                            customEnums: true
                        }
                    }
                }
            }
        }
    })

    res
        .status(200)
        .json(lead)
}