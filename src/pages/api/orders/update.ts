import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {UpdateOrderDto} from "@/data/dto/orders/update-order.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateOrderDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const order = await prisma.orders.update({
        where: {
            id: dto?.id
        },
        data: {
            ...dto,
        },
        include: {
            client: true,
            offer: {
                include: {
                    offerServiceTasks: true
                }
            }
        }
    })

    res
        .status(200)
        .json(order)
}