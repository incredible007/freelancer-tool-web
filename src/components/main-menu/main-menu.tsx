import React from 'react';
import classes from './main-menu.module.css'
import {useRouter} from "next/router";
import Link from "next/link";
import HStack from "@/components/layouts/hstack/h-stack";
import {NavRoutes} from "@/navigation/nav-routes";
import VStack from "@/components/layouts/vstack/v-stack";
import { motion } from 'framer-motion'
import {useBaseStore} from "@/store/use-base.store";

const MainMenu = () => {

    const {
        toggleConfirmLogout
    } = useBaseStore(state => state)

    const { pathname } = useRouter()

    return (
        <>

            <div className={classes.root}>

                <motion.img
                    transition={{duration: 0.6, type: 'spring', damping: 8}}
                    whileHover={{rotate: 360}}
                    src='/icons/100_px_logo.svg'
                    style={{padding: '60px 0px'}}
                />

                <Link
                    href={NavRoutes.LEADS}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.LEADS) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Лиды
                    </HStack>
                </Link>

                <Link
                    href={NavRoutes.OFFERS}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.OFFERS) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Предложения
                    </HStack>
                </Link>

                <Link
                    href={NavRoutes.TASK_TEMPLATES}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.TASK_TEMPLATES) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Шаблоны задач
                    </HStack>
                </Link>

                <Link
                    href={NavRoutes.CLIENTS}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.CLIENTS) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Клиенты
                    </HStack>
                </Link>

                <Link
                    href={NavRoutes.ORDERS}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.ORDERS) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Заказы
                    </HStack>
                </Link>

                <Link
                    href={NavRoutes.INVOICES}
                    className={classes.linkScope}
                    style={{color: pathname.includes(NavRoutes.INVOICES) ? '#4f3fde' : '#222326' }}
                >
                    <HStack gap={20} verticalAlign={'center'}>
                        <img src='/icons/home_icon.svg'/>
                        Счета
                    </HStack>
                </Link>

                <HStack
                    width={'100%'}
                    padding={'60px 20px'}
                    horizontalAlign={'space-between'}
                >
                    <HStack verticalAlign={'center'}>
                        <div
                            className={classes.circle}
                        >
                            <img src='/icons/user_setttings_icon.svg'/>
                        </div>

                        <VStack padding={'0 20px'}>
                            <label>
                                Пользователь
                            </label>
                            <label>
                                Admin
                            </label>
                        </VStack>
                    </HStack>

                    <img
                        src='/icons/logout_icon.svg'
                        className={classes.logout}
                        onClick={() => toggleConfirmLogout(true)}
                    />
                </HStack>

                <label
                    className={classes.caption}
                >
                    Admin - version 0.0.9
                </label>

            </div>

        </>
    );
};

export default MainMenu;