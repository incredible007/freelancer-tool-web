import {NextApiRequest, NextApiResponse} from "next";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    // const dto: CreateOrderDto | undefined = req.body
    //
    // console.log('=====================')
    // console.log(dto)
    // console.log('=====================')
    //
    // const order = await prisma.orders.create({
    //     data: {
    //         ...dto,
    //     },
    // })
    //
    // res
    //     .status(200)
    //     .json(order)
}