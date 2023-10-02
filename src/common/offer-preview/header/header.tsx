import React, {FC} from 'react';
import HStack from "@/components/layouts/hstack/h-stack";
import TabPreviewButton from "@/components/tab-preview-button/tab-preview-button";
import {localizedOfferTabs, OfferTabs} from "@/common/offer-preview/offer-tabs";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/common/offer-preview/offer-preview.module.css";
import {prettyDateTime} from "@/utils/date-formatter";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";
import {shallow} from "zustand/shallow";

interface HeaderProps {
    currTab?: OfferTabs
    onUpdate?: (val: OfferTabs) => void
}

const Header: FC<HeaderProps> = ({ currTab, onUpdate = () => {} }) => {

    const {
        offer,
        fetchOfferModel,
        onCreateTask
    } = useOfferPreviewStore(state => state, shallow)

    return (
        <>
            <HStack gap={30}>

                <TabPreviewButton
                    text={localizedOfferTabs(OfferTabs.INFO)}
                    isSelected={OfferTabs.INFO === currTab}
                    onClick={() => onUpdate(OfferTabs.INFO)}
                />

                <TabPreviewButton
                    text={localizedOfferTabs(OfferTabs.INVOICES)}
                    isSelected={OfferTabs.INVOICES === currTab}
                    count={offer?._count?.invoices}
                    onClick={() => onUpdate(OfferTabs.INVOICES)}
                />

            </HStack>

            <HStack
                width={'100%'}
                flexWrap={'nowrap'}
                horizontalAlign={'space-between'}
                verticalAlign={'center'}
            >
                <VStack
                    gap={5}
                    horizontalAlign={'flex-start'}
                >
                    <label
                        className={classes.caption}
                    >
                        { `ID ${offer?.id} Создан ${prettyDateTime(offer?.createdAt)}` }
                    </label>
                    <label
                        className={classes.title}
                    >
                        { offer?.name ?? 'Без имени' }
                    </label>
                </VStack>

                <HStack
                    gap={10}
                >
                    <IconButton
                        type={IconButtonType.REFRESH}
                        onClick={fetchOfferModel}
                    />
                    <IconButton
                        type={IconButtonType.DESTROY}
                    />
                    <IconButton
                        type={IconButtonType.EMAIL}
                    />
                    <IconButton
                        type={IconButtonType.CREATE_TASK}
                        onClick={onCreateTask}
                    />
                    <IconButton
                        type={IconButtonType.SMS}
                    />
                    <IconButton
                        type={IconButtonType.CONVERT}
                    />
                    <IconButton
                        type={IconButtonType.ETC}
                    />
                </HStack>
            </HStack>
        </>
    );
};

export default Header;