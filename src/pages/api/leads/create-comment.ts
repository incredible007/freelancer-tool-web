import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadCommentDto} from "@/data/dto/lead/create-lead-comment.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateLeadCommentDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const activity = await prisma.leadActivity.create({
        data: {
            commentText: dto?.text,
            leadId: dto?.leadId,
            type: 'COMMENT_CREATED'
        }
    })


    res
        .status(200)
        .json(activity)
}