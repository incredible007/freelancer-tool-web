import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    console.log('==========================')
    console.log(req.query.leadId)
    console.log('==========================')

    const lead = await prisma.leads.findFirst({
        where: {
            id: Number(req.query.leadId),
            isArchive: {
                not: true
            }
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            _count: {
                select: {
                    offers: {
                        where: {
                            NOT: {
                                isArchive: true
                            }
                        }
                    },
                    invoices: {
                        where: {
                            NOT: {
                                isArchive: true
                            }
                        }
                    },
                    tasks: true
                }
            },
            offers: {
                where: {
                    NOT: {
                        isArchive: true
                    }
                },
                include: {
                    items: true
                }
            },
            tasks: {
                include: {
                    subTasks: true
                }
            },
            contacts: true,
            invoices: {
                include: {
                    invoiceItems: true
                }
            },
            stage: true,
            customFieldValues: {
                include: {
                    customEnums: true,
                    customFieldTemplate: {
                        include: {
                            customEnums: true
                        }
                    }
                }
            },
        }
    })

    res
        .status(200)
        .json(lead)
}