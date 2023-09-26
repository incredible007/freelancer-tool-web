import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {LeadModel} from "@/data/models/lead/lead.model";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const lead: LeadModel | undefined = req.body.leadModel

    console.log('=====================')
    console.log(lead)
    console.log('=====================')

    const phone = lead?.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value ?? 'Undefined'
    const email = lead?.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value ?? 'Undefined'
    const telegram = lead?.contacts?.find(i => i.contactType === ContactTypes.TELEGRAM)?.value ?? 'Undefined'

    await prisma.leads.update({
        where: {
            id: lead?.id
        },
        data: {
            isArchive: true
        }
    })

    const client = await prisma.clients.create({
        data: {
            name: lead?.name,
            secondName: lead?.secondName,
            contacts: {
                createMany: {
                    data: [
                        {
                            contactType: ContactTypes.EMAIL_TYPE,
                            value: email
                        },
                        {
                            contactType: ContactTypes.PHONE_TYPE,
                            value: phone
                        },
                        {
                            contactType: ContactTypes.TELEGRAM,
                            value: telegram
                        },
                    ]
                }
            }
        },
        include: {
            contacts: true
        }
    })

    res
        .status(200)
        .json(client)
}