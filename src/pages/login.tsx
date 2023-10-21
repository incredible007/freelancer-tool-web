import React, {useEffect, useState} from 'react';
import {useBaseStore} from "@/store/use-base.store";
import {shallow} from "zustand/shallow";
import {useRouter} from "next/router";
import {NavRoutes} from "@/navigation/nav-routes";
import {LoginDto} from "@/data/dto/login.dto";
import {Input, PrimaryButton, SystemNotificationsStack, VStack} from "@trcitw/stardev-uikit-lib";
import classes from '@/pages-components/login-page/login.module.css'

const Login = () => {

    const {
        isAuthorized,
        login,
        messages,
        detachMessage
    } = useBaseStore(state => state, shallow)

    const [loginVal, setLogin] = useState<string>()
    const [password, setPass] = useState<string>()

    const { push } = useRouter()

    useEffect(() => {
        if (isAuthorized) push(NavRoutes.LEADS)
    }, [isAuthorized])

    const loginFunc = () => {
        const dto: LoginDto = {
            login: loginVal ?? '',
            password: password ?? ''
        }
        login(dto)
    }

    return (
        <>
            <SystemNotificationsStack
                notifications={messages}
                onDetach={detachMessage}
            />

            {
                isAuthorized ?
                    <>
                        <label>
                            Успешная авторизация
                        </label>
                    </>
                    :
                    <div
                        className={classes.background}
                    >
                        <img
                            src='/icons/100_px_logo.svg'
                            className={classes.logo}
                        />

                        <div
                            className={classes.wrapper}
                        >
                            <label
                                className={classes.title}
                            >
                                Авторизация
                            </label>

                            <VStack
                                gap={30}
                                width={'100%'}
                            >
                                <Input
                                    hint={'Логин'}
                                    value={loginVal}
                                    onUpdate={setLogin}
                                />
                                <Input
                                    hint={'Пароль'}
                                    value={password}
                                    type={'password'}
                                    onUpdate={setPass}
                                />
                            </VStack>

                            <PrimaryButton
                                text={'Авторизоваться'}
                                disabled={loginVal === '' || password === ''}
                                onClick={loginFunc}
                            />
                        </div>

                        <label
                            className={classes.caption}
                        >
                            Политика конфиденциальности Все права защищены 2023
                        </label>
                    </div>
            }

        </>
    );
};

export default Login;