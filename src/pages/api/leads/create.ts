import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateLeadDto | undefined = req.body

    const stage = await prisma.stages.findFirst({
        where: {
            stageType: 'LEAD'
        },
        orderBy: {
            order: 'asc'
        }
    })

    const lead = await prisma.leads.create({
        data: {
            name: dto?.name,
            secondName: dto?.clientSecondName,
            stageId: dto?.stageId ?? stage?.id,
            contacts: {
                createMany: {
                    data: [
                        {
                            contactType: ContactTypes.EMAIL_TYPE,
                            value: dto?.email
                        },
                        {
                            contactType: ContactTypes.PHONE_TYPE,
                            value: dto?.phone
                        },
                        {
                            contactType: ContactTypes.TELEGRAM,
                            value: dto?.telegram
                        },
                    ]
                }
            }
        },
        include: {
            offers: true,
            contacts: true,
            stage: true
        }
    })

    res
        .status(200)
        .json(lead)
}