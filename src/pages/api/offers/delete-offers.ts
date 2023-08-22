import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: number[] | undefined = req.body.offerId

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    await prisma.offers.updateMany({
        where: {
            id: {
                in: dto
            }
        },
        data: {
            isArchive: true
        }
    })

    res
        .status(200)
        .json({})
}