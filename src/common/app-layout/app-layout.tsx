import React, {FC, ReactNode, useEffect} from 'react';
import {useBaseStore} from "@/store/use-base.store";
import VStack from "@/components/layouts/vstack/v-stack";
import MainMenu from "@/components/main-menu/main-menu";
import 'overlayscrollbars/overlayscrollbars.css';
import '@trcitw/stardev-uikit-lib/dist/esm/index.css'
import LeadPreview from "@/common/lead-preview/lead-preview";
import OfferPreview from "@/common/offer-preview/offer-preview";

interface AppLayoutProps {
    children: ReactNode
}

const AppLayout: FC<AppLayoutProps> = ({ children  }) => {

    const {
        isAuthorized,
        fetchStages,
        fetchTemplates,
        fetchTableConstructor
    } = useBaseStore(state => state)

    useEffect(() => {
        useBaseStore.persist.rehydrate()
        fetchStages()
        fetchTemplates()
        fetchTableConstructor()
    }, [])

    useEffect(() => {
        if (isAuthorized) {
            // fetchStages()
        }
    }, [isAuthorized])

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
                        <LeadPreview/>

                        <OfferPreview/>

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