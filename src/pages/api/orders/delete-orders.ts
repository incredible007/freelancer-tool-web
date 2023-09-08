import {NextApiRequest, NextApiResponse} from "next";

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