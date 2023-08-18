import React from 'react';
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import VStack from "@/components/layouts/vstack/v-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import MainButton from "@/components/buttons/main-button/main-button";

const CreateLead = () => {

    const {
        isCreateModelActive,
        dismissCreate
    } = useLeadsStore(state => state, shallow)

    return (
        <FullscreenModal
            isActive={isCreateModelActive}
            onDismiss={dismissCreate}
        >
            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    width={849}
                    minHeight={600}
                    maxHeight={'90vh'}
                    gap={60}
                    padding={60}
                    flexWrap={'nowrap'}
                >
                    <VStack gap={20}>
                        <PhoneInput/>
                        <TextInput hint={'Название лида'}/>
                        <TextInput hint={'Фамилия клиента'}/>
                        <TextInput hint={'Почта'}/>
                        <TextInput hint={'Телеграм'}/>
                    </VStack>

                    <MainButton title={'Создать лид'}/>
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateLead;