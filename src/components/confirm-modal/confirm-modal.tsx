import React, {FC} from 'react';
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";
import SmallButton from "@/components/buttons/small-button/small-button";

interface ConfirmModalProps {
    title?: string
    description?: string
    isConfirmActive: boolean
    onDismiss: () => void
    onConfirm: () => void
}

const ConfirmModal: FC<ConfirmModalProps> = ({ title, isConfirmActive, onConfirm, onDismiss, description }) => {


    return (
        <>
            <FullscreenModal
                isActive={isConfirmActive}
                onDismiss={onDismiss}
            >
                <VStack gap={20} padding={30} horizontalAlign={'center'} maxWidth={400}>
                    <label>
                        { title }
                    </label>

                    <label>
                        { description }
                    </label>

                    <HStack flexWrap={'nowrap'} gap={10}>
                        <SmallButton
                            onClick={onDismiss}
                            title={'Отмена'}
                        />
                        <SmallButton
                            onClick={onConfirm}
                            title={'Подтвердить'}
                        />
                    </HStack>
                </VStack>

            </FullscreenModal>

        </>
    );
};

export default ConfirmModal;