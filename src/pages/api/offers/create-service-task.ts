import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferServiceTaskDto | undefined = req.body.dto

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const task = await prisma.offerServiceTasks.create({
        data: {
            ...dto,
            // offerId: Number(req.query.offerId),
            offerServiceSubtasks: {
                createMany: {
                    data: [
                        ...dto?.offerServiceSubtasks?.map(s => ({
                            name: s.name
                        })) ?? []
                    ]
                }
            }
        },
        include: {
            offerServiceSubtasks: true
        }
    })

    res
        .status(200)
        .json(task)
}