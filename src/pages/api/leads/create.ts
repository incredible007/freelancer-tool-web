import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {ContactTypes} from "@/data/enums/contact-types";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateLeadDto | undefined = req.body

    const stages = await prisma.stages.findMany({
        where: {
            stageType: 'LEAD'
        }
    })
    const initStage = stages
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .at(0)

    const lead = await prisma.leads.create({
        data: {
            name: dto?.name,
            secondName: dto?.clientSecondName,
            stageId: initStage?.id,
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