import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferCommentDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const comment = await prisma.offerComments.create({
        data: {
            ...dto
        },
    })

    res
        .status(200)
        .json(comment)
}