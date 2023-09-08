import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateOfferCommentDto} from "@/data/dto/offer/create-offer-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateOfferCommentDto | undefined = req.body

    const comment = await prisma.offerActivity.create({
        data: {
            ...dto,
            type: 'COMMENT_CREATED'
        },
    })

    res
        .status(200)
        .json(comment)
}