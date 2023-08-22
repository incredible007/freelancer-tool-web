import {NextApiRequest, NextApiResponse} from "next";
import {CreateTaskTemplateDto} from "@/data/dto/task-template/create-task-template.dto";
import {prisma} from "@/data/prisma";
import {UpdateTaskTemplateDto} from "@/data/dto/task-template/update-task-template.dto";
import {ContactTypes} from "@/data/enums/contact-types";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateTaskTemplateDto | undefined = req.body.dto

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const template = await prisma.taskTemplates.update({
        where: {
            id: dto?.id
        },
        data: {
            ...dto,
            subtaskTemplates: {
                updateMany: [
                    ...dto?.subtaskTemplates?.map(i => ({
                        where: {
                            taskTemplateId: dto?.id
                        },
                        data: {
                            name: i.name
                        }
                    })) ?? []
                ]
            }
        },
        include: {
            subtaskTemplates: true
        }
    })

    res
        .status(200)
        .json(template)
}