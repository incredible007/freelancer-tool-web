import React from 'react';
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";
import SmallButton from "@/components/buttons/small-button/small-button";
import {useTaskTemplatesStore} from "@/store/use-tasks-templates.store";
import {shallow} from "zustand/shallow";

const ConfirmDeleteModal = () => {

    const {
        isConfirmDeleteActive,
        dismissDelete,
        selectedTemplates,
        destroyTemplates
    } = useTaskTemplatesStore(state => state, shallow)
    return (
        <>
            <FullscreenModal
                isActive={isConfirmDeleteActive}
                onDismiss={dismissDelete}
            >
                <VStack
                    gap={20}
                    padding={30}
                    horizontalAlign={'center'}
                    maxWidth={400}
                >
                    <label>
                        { 'Подтвердите архивацию' }
                    </label>

                    <label>
                        Выбранные лиды:
                        {
                            selectedTemplates.map(i => ` ${i.name ?? 'Без имени'}, `)
                        }
                    </label>

                    <HStack
                        flexWrap={'nowrap'}
                        gap={10}
                    >
                        <SmallButton
                            onClick={dismissDelete}
                            title={'Отмена'}
                        />
                        <SmallButton
                            onClick={destroyTemplates}
                            title={'Подтвердить'}
                        />
                    </HStack>
                </VStack>


            </FullscreenModal>

        </>
    );
};

export default ConfirmDeleteModal;