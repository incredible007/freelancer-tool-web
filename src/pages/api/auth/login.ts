import {NextApiRequest, NextApiResponse} from "next";
import {prisma} from "@/data/prisma";
import {LoginDto} from "@/data/dto/login.dto";
import * as bcrypt from "bcrypt";
import * as jose from 'jose';

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    const dto: LoginDto | undefined = req.body.dto

    console.log("=======================")
    console.log(dto)
    console.log("=======================")

    const auth = await prisma.managerAuthViaPassword.findFirst({
        where: {
            login: dto?.login
        }
    })
    const pass = auth?.passwordSha256
    if (!pass) {
        res
            .status(400)
            .json('Неверный логин или пароль')
    }

    const isPassCorrect = await bcrypt.compare(dto?.password ?? '', pass ?? '')

    if (isPassCorrect) {
        const secret = new TextEncoder().encode(
            'SECRET',
        )
        const payload = {
            user_type: 'ADMIN'
        }
        const jwt = await new jose.SignJWT(payload)
            .setProtectedHeader({ alg: 'HS256' })
            .setIssuedAt()
            .setIssuer('urn:example:issuer')
            .setAudience('urn:example:audience')
            .setExpirationTime('120d')
            .sign(secret)

        res
            .status(200)
            .json({
                token: jwt
            })
    } else {
        res
            .status(400)
            .json('Неверный логин или пароль')
    }
}