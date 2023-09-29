import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const data = await prisma.tableConstructors.findMany()

    res
        .status(200)
        .json(data)
}