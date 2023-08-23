import {NextApiRequest, NextApiResponse} from "next";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";
import {prisma} from "@/data/prisma";
import {FetchDto} from "@/data/dto/fetch.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const fetch: FetchDto | undefined = req.body.fetch

    const orders = await prisma.orders.findMany({
        ...fetch,
        // where: {
        //     isArchive: {
        //         not: true
        //     }
        // },
        orderBy: {
            createdAt: 'desc'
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
        .json(orders)
}