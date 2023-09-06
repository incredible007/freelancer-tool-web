import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {

    await prisma.$transaction([
        prisma.offerServiceSubtasks.deleteMany({
            where: {
                offerServiceTaskId: Number(req.query.serviceId)
            }
        }),
        prisma.offerServiceTasks.delete({
            where: {
                id: Number(req.query.serviceId)
            },
            include: {

            }
        }),
    ])

    res
        .status(200)
        .json({})
}