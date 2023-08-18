import React, {FC, ReactNode, useEffect} from 'react';
import {useBaseStore} from "@/store/use-base.store";
import {shallow} from "zustand/shallow";
import VStack from "@/components/layouts/vstack/v-stack";
import MainMenu from "@/components/main-menu/main-menu";
import 'overlayscrollbars/overlayscrollbars.css';

interface AppLayoutProps {
    children: ReactNode
}

const AppLayout: FC<AppLayoutProps> = ({ children  }) => {

    const {
        isAuthorized
    } = useBaseStore(state => state, shallow)

    useEffect(() => {
        useBaseStore.persist.rehydrate()
    }, [])

    return (
        <>
            {
                isAuthorized ?
                    <>
                        <h1>
                            Unauthorized
                        </h1>
                    </>
                    :
                    <>
                        <MainMenu/>

                        <VStack>
                            { children }
                        </VStack>
                    </>
            }
        </>
    );
};

export default AppLayout;