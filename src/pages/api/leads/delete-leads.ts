import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const leadIDs: number[] | undefined = req.body.leadsId

    console.log('=====================')
    console.log(leadIDs)
    console.log('=====================')

    const result = await prisma.$transaction([
        prisma.leadActivity.deleteMany({
            where: {
                leadId: {
                    in: leadIDs
                }
            }
        }),
        prisma.customFieldValues.deleteMany({
            where: {
                leadId: {
                    in: leadIDs,
                },
                offerId: null,
                invoiceId: null,
                clientId: null,
                taskId: null,
                orderId: null,
                noteId: null,
                offerItemId: null,
                invoiceItemId: null
            }
        }),
        prisma.customFieldValues.updateMany({
            where: {
                leadId: {
                    in: leadIDs,
                },
                NOT: {
                    offerId: null,
                    invoiceId: null,
                    clientId: null,
                    taskId: null,
                    orderId: null,
                    noteId: null,
                    offerItemId: null,
                    invoiceItemId: null
                }
            },
            data: {
                leadId: null
            }
        }),
        prisma.offers.updateMany({
            where: {
                leadId: {
                    in: leadIDs
                }
            },
            data: {
                leadId: null
            }
        }),
        prisma.invoices.updateMany({
            where: {
                leadId: {
                    in: leadIDs
                }
            },
            data: {
                leadId: null
            }
        }),
        prisma.clients.updateMany({
            where: {
                leadId: {
                    in: leadIDs
                }
            },
            data: {
                leadId: null
            }
        }),
        prisma.tasks.updateMany({
            where: {
                leadId: {
                    in: leadIDs,
                },
                NOT: {
                    offerId: null,
                    invoiceId: null,
                    clientId: null,
                    orderId: null,
                }
            },
            data: {
                leadId: null
            }
        }),
        prisma.leads.deleteMany({
            where: {
                id: {
                    in: leadIDs
                },
            },
        })
    ])

    // await prisma.tasks.deleteMany({
    //     where: {
    //         leadId: {
    //             in: leadIDs,
    //         },
    //         offerId: null,
    //         invoiceId: null,
    //         clientId: null,
    //         orderId: null,
    //     },
    // })

    res
        .status(200)
        .json({})
}