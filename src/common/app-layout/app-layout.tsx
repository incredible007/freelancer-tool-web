import React, {FC, ReactNode, useEffect} from 'react';
import {useBaseStore} from "@/store/use-base.store";
import VStack from "@/components/layouts/vstack/v-stack";
import MainMenu from "@/components/main-menu/main-menu";
import 'overlayscrollbars/overlayscrollbars.css';
import '@trcitw/stardev-uikit-lib/dist/esm/index.css'
import LeadPreview from "@/common/lead-preview/lead-preview";
import OfferPreview from "@/common/offer-preview/offer-preview";
import Login from "@/pages/login";
import ConfirmModal from "@/components/confirm-modal/confirm-modal";

interface AppLayoutProps {
    children: ReactNode
}

const AppLayout: FC<AppLayoutProps> = ({ children  }) => {

    const {
        isAuthorized,
        fetchStages,
        fetchTemplates,
        fetchTableConstructor,
        isConfirmLogoutActive,
        logout,
        toggleConfirmLogout
    } = useBaseStore(state => state)

    useEffect(() => {
        useBaseStore.persist.rehydrate()
    }, [])

    useEffect(() => {
        if (isAuthorized) {
            fetchStages()
            fetchTemplates()
            fetchTableConstructor()
        }
    }, [isAuthorized])

    return (
        <>
            <ConfirmModal
                isConfirmActive={isConfirmLogoutActive}
                onDismiss={() => toggleConfirmLogout(false)}
                onConfirm={logout}
            />

            {
                isAuthorized ?
                    <>
                        <LeadPreview/>

                        <OfferPreview/>

                        <MainMenu/>

                        <VStack>
                            { children }
                        </VStack>
                    </>
                    :
                    <>
                        <Login/>
                    </>
            }
        </>
    );
};

export default AppLayout;