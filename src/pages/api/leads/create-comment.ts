import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateLeadCommentDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const comment = await prisma.comments.create({
        data: {
            text: dto?.text
        }
    })
    const commentConnect = await prisma.leadComments.create({
        data: {
            leadId: dto?.leadId,
            commentId: comment.id
        },
    })

    res
        .status(200)
        .json(comment)
}