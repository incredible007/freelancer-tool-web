import React from 'react';
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {useLeadsStore} from "@/store/use-leads.store";
import {startServer} from "next/dist/server/lib/start-server";
import {shallow} from "zustand/shallow";
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import SmallButton from "@/components/buttons/small-button/small-button";

const ConfirmDeleteModal = () => {

    const {
        isConfirmDeleteActive,
        dismissDelete,
        destroyLeads,
        selectedLeads
    } = useLeadsStore(state => state, shallow)

    return (
        <>
            <FullscreenModal
                isActive={isConfirmDeleteActive}
                onDismiss={dismissDelete}
            >
                <VStack gap={20} padding={30} horizontalAlign={'center'} maxWidth={400}>
                    <label>
                        { 'Подтвердите архивацию' }
                    </label>

                    <label>
                        Выбранные лиды:
                        {
                            selectedLeads.map(i => ` ${i.name ?? 'Без имени'}, `)
                        }
                    </label>

                    <HStack flexWrap={'nowrap'} gap={10}>
                        <SmallButton onClick={dismissDelete} title={'Отмена'}/>
                        <SmallButton onClick={destroyLeads} title={'Подтвердить'}/>
                    </HStack>
                </VStack>


            </FullscreenModal>

        </>
    );
};

export default ConfirmDeleteModal;