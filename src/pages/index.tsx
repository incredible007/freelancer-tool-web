import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import classes from '@/styles/Home.module.css'
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import HStack from "@/components/layouts/hstack/h-stack";
import {useRef, useState} from "react";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import DateInput from "@/components/inputs/date-input/date-input";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import MainButton from "@/components/buttons/main-button/main-button";

export default function Home() {

    const [searchSearchValue, setSearchSearchValue] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)

    return (
        <>
            <Head>
                <title>Create Next App</title>

            </Head>

            <main>

                <OverlayScrollbarsComponent
                    options={ { scrollbars: { autoHide: 'scroll' } } }
                    defer
                >
                    <VStack
                        padding={'30px 30px 30px 367px'}
                        gap={20}
                        height={'100vh'}
                        flexWrap={'nowrap'}
                    >
                        <TextInput hint={'123123'}/>

                        <MultilineInput hint={'2134324'} height={400}/>

                        <DateInput/>

                        <PhoneInput hint={'Phone'}/>

                        <MoneyInput hint={'Hint input'}/>

                        <MainButton title={'MainButton'} isDisable={true}/>

                        <label
                            className={classes.title}
                        >
                            Родители
                        </label>

                        <HStack
                            width={'100%'}
                            horizontalAlign={'space-between'}
                        >
                            {/*<IconInput*/}
                            {/*    value={searchSearchValue}*/}
                            {/*    placeholder={'Поиск по имени родителя'}*/}
                            {/*    onUpdateValue={searchFunc}*/}
                            {/*/>*/}

                            <HStack gap={20}>

                                {/*<IconButton*/}
                                {/*    type={IconButtonType.CREATE_FROM_CSV}*/}
                                {/*    onClick={() => inputRef.current?.click()}*/}
                                {/*/>*/}
                                {/*<IconButton*/}
                                {/*    type={IconButtonType.CREATE}*/}
                                {/*    onClick={onCreateParent}*/}
                                {/*/>*/}
                                {/*<IconButton*/}
                                {/*    type={IconButtonType.REFRESH}*/}
                                {/*    onClick={fetchParents}*/}
                                {/*/>*/}
                            </HStack>
                        </HStack>

                        {
                            // isFetching ?
                            //     <MainLoader/>
                            //     :
                            //     <ParentsTable/>
                        }

                    </VStack>
                </OverlayScrollbarsComponent>

            </main>
        </>
    )
}
