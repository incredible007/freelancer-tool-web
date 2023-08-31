import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateLeadDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const lead = await prisma.leads.update({
        where: {
            id: dto?.id
        },
        data: {
            name: dto?.name,
            secondName: dto?.clientSecondName,
            contacts: {
                updateMany: [
                    {
                        where: {
                            leadId: dto?.id,
                            contactType: ContactTypes.EMAIL_TYPE
                        },
                        data: {
                            value: dto?.email
                        }
                    },
                    {
                        where: {
                            leadId: dto?.id,
                            contactType: ContactTypes.PHONE_TYPE,
                        },
                        data: {
                            value: dto?.phone
                        }
                    },
                    {
                        where: {
                            leadId: dto?.id,
                            contactType: ContactTypes.TELEGRAM,
                        },
                        data: {
                            value: dto?.telegram
                        }
                    }
                ],
            }
        },
        include: {
            offers: {
                where: {
                    NOT: {
                        isArchive: true
                    }
                },
                include: {
                    offerServiceTasks: true
                }
            },
            tasks: {
                include: {
                    subTasks: true
                }
            },
            contacts: true
        }
    })

    res
        .status(200)
        .json(lead)
}