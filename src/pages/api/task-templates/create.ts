import {NextApiRequest, NextApiResponse} from "next";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";
import {prisma} from "@/data/prisma";
import {CreateTaskTemplateDto} from "@/data/dto/task-template/create-task-template.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateTaskTemplateDto | undefined = req.body.dto

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const template = await prisma.taskTemplates.create({
        data: {
            ...dto,
            subtaskTemplates: {
                createMany: {
                    data: [
                        ...dto?.subtaskTemplates?.map(i => ({
                            name: i.name
                        })) ?? []
                    ]
                }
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