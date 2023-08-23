import {NextApiRequest, NextApiResponse} from "next";
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import {prisma} from "@/data/prisma";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOrderDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const order = await prisma.orders.create({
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