import {NextApiRequest, NextApiResponse} from "next";
import {FetchDto} from "@/data/dto/fetch.dto";
import {prisma} from "@/data/prisma";
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: CreateInvoiceDto | undefined = req.body.dto

    const invoice = await prisma.invoices.create({
        data: {
            ...dto,
            offerToInvoices: {
                createMany: {
                    data: [
                        ...dto?.offerToInvoices ?? []
                    ]
                }
            },
            invoiceItems: {
                createMany: {
                    data: [
                        ...dto?.invoiceItems ?? []
                    ]
                }
            }
        },
        include: {
            lead: true,
            client: true,
            bankDetail: true,
            invoiceItems: true,
            order: true
        }
    })

    res
        .status(200)
        .json(invoice)
}