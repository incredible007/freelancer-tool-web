import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateClientCommentDto} from "@/data/dto/clients/create-client-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateClientCommentDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const comment = await prisma.clientActivity.create({
        data: {
            ...dto
        },
    })

    res
        .status(200)
        .json(comment)
}