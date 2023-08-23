import {NextApiRequest, NextApiResponse} from "next";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {prisma} from "@/data/prisma";
import {ContactTypes} from "@/data/enums/contact-types";
import {CreateClientDto} from "@/data/dto/clients/create-client.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateClientDto | undefined = req.body

    console.log('=====================')
    console.log(dto)
    console.log('=====================')

    const client = await prisma.clients.create({
        data: {
            name: dto?.clientName,
            secondName: dto?.clientSecondName,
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
                        // {
                        //     contactType: ContactTypes.TEL,
                        //     value: dto?.email
                        // },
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