import React, {FC, useEffect, useState} from 'react';
import {CreateOfferDto} from "@/data/dto/offer/create-offer.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import MoneyInput from "@/components/inputs/money-input/money-input";
import NumberInput from "@/components/inputs/number-input/number-input";
import ClientSelect from "@/common/client-select/client-select";
import LeadSelect from "@/common/lead-select/lead-select";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import MainButton from "@/components/buttons/main-button/main-button";
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead/lead.model";
import {CreateOfferItemDto} from "@/data/dto/offer/create-offer-item.dto";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import CreateOfferItemModal from "@/components/create-offer-item-modal/create-offer-item-modal";
import OfferItem from "@/components/offer-item/offer-item";
import {makeId, makeNumberId} from "@/utils/make-id";

interface CreateOfferProps {
    initialClient?: ClientModel
    initialLead?: LeadModel
    isActive?: boolean
    onDismiss?: () => void
    onCreate?: (dto: CreateOfferDto) => void
}

const CreateOfferModal: FC<CreateOfferProps> = ({
                                                    initialClient,
                                                    initialLead,
                                                    onDismiss = () => {},
                                                    isActive = false,
                                                    onCreate = () => {}
                                                }) => {

    const [name, setName] = useState<string>()
    const [amount, setAmount] = useState<number>()
    const [timeAmount, setTimeAmount] = useState<number>()
    const [client, setClient] = useState<ClientModel>()
    const [lead, setLead] = useState<LeadModel>()
    const [clarification, setClarification] = useState<string>()
    const [offerItems, setOfferItems] = useState<CreateOfferItemDto[]>([])

    const [itemModel, setItemModel] = useState<CreateOfferItemDto>()
    const [itemModelIndex, setItemModelIndex] = useState<number>()
    const [isItemModalActive, setItemModalActive] = useState(false)

    useEffect(() => {
        setClient(initialClient)
        setLead(initialLead)
    }, [initialClient, initialLead])

    const createOrUpdateItem = (dto: CreateOfferItemDto) => {
        setOfferItems(
            itemModelIndex !== undefined ?
                offerItems.map((i, index) => index === itemModelIndex ? dto : i)
                :
                [...offerItems, dto]
        )
        setItemModel(undefined)
        setItemModelIndex(undefined)
    }

    const createOffer = () => {
        const dto: CreateOfferDto = {
            clientId: client?.id,
            leadId: lead?.id,
            clarification: clarification,
            name: name,
            totalPrice: amount,
            items: offerItems
        }
        onCreate(dto)
    }

    return (
        <>

            <FullscreenModal
                isActive={isActive}
                onDismiss={onDismiss}
            >
                <OverlayScrollbarsComponent
                    options={ { scrollbars: { autoHide: 'scroll' } } }
                    defer
                >
                    <VStack
                        width={700}
                        minHeight={600}
                        maxHeight={'90vh'}
                        gap={60}
                        padding={60}
                        flexWrap={'nowrap'}
                    >
                        <label>
                            Создание предложения
                        </label>

                        <VStack gap={20}>

                            <TextInput
                                hint={'Название предложения'}
                                value={name}
                                onUpdateValue={setName}
                            />

                            <MoneyInput
                                hint={'Сумма предложения'}
                                value={amount}
                                // onUpdateValue={setAmount}
                            />

                            <NumberInput
                                hint={'Временные затраты'}
                                value={timeAmount}
                                // onUpdateValue={setAmount}
                            />

                            <ClientSelect
                                selected={client}
                                onUpdate={setClient}
                            />

                            <LeadSelect
                                selected={lead}
                                onUpdate={setLead}
                            />

                            <MultilineInput
                                hint={'Уточнение для клиента'}
                                value={clarification}
                                onUpdateValue={setClarification}
                                height={200}
                            />

                            <HStack
                                width={'100%'}
                                horizontalAlign={'space-between'}
                            >
                                <label>
                                    Услуги
                                </label>

                                <IconButton
                                    type={IconButtonType.CREATE}
                                    onClick={() => setItemModalActive(true)}
                                />
                            </HStack>

                            <VStack
                                flexWrap={'nowrap'}
                                gap={5}
                            >
                                {
                                    offerItems.map((i, index) => (
                                        <OfferItem
                                            title={i.name}
                                            description={i.description}
                                            amount={i.price}
                                            timeEstimationSec={i.timeAmountSec}
                                            subtasks={i.subItems?.map(s => ({...s, id: makeNumberId()}))}
                                            key={makeId()}
                                            onDestroy={() => setOfferItems(offerItems.filter(o => o !== i))}
                                            onPreviewClicked={() => {
                                                setItemModel(i)
                                                setItemModelIndex(index)
                                                setItemModalActive(true)
                                            }}
                                        />
                                    ))
                                }
                            </VStack>

                        </VStack>

                        <MainButton
                            title={'Создать предложение'}
                            onClick={createOffer}
                        />

                    </VStack>

                </OverlayScrollbarsComponent>
            </FullscreenModal>

            <CreateOfferItemModal
                isActive={isItemModalActive}
                initialDto={itemModel}
                onCreate={createOrUpdateItem}
                onDismiss={() => setItemModalActive(false)}
            />

        </>
    );
};

export default CreateOfferModal;