import {NextApiRequest, NextApiResponse} from "next";
import {UpdateLeadDto} from "@/data/dto/lead/update-lead.dto";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {UpdateClientDto} from "@/data/dto/clients/update-client.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: UpdateClientDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const client = await prisma.clients.update({
        where: {
            id: dto?.id
        },
        data: {
            name: dto?.clientName,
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
                    }
                ],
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