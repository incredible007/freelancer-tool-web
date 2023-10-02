import React, {useState} from 'react';
import classes from "./orders.module.css";
import {shallow} from "zustand/shallow";
import {useOrdersStore} from "@/store/use-orders.store";
import {OfferModel} from "@/data/models/offer/offer.model";
import {CreateOrderDto} from "@/data/dto/orders/create-order.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import MainButton from "@/components/buttons/main-button/main-button";
import OfferSelect from "@/common/offer-select/offer-select";
import DateInput from "@/components/inputs/date-input/date-input";

const CreateOrder = () => {

    const {
        isCreateModelActive,
        dismissCreate,
        createOrder
    } = useOrdersStore(state => state, shallow)

    const [name, setName] = useState<string>()
    const [deadline, setDeadline] = useState<Date>()
    const [offer, setOffer] = useState<OfferModel>()

    const createOrderFunc = () => {
        const dto: CreateOrderDto = {
            name: name ?? offer?.name,
            deadline: deadline,
            offerId: offer?.id,
            clientId: offer?.clientId
        }
        createOrder(dto)
    }

    const onSetOffer = (offer: OfferModel) => {
        setName(offer.name)
        setOffer(offer)
    }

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
                    <label className={classes.createTitle}>
                        { 'Создание заказа' }
                    </label>

                    <VStack gap={20}>

                        <OfferSelect
                            selected={offer}
                            onUpdate={onSetOffer}
                        />

                        <TextInput
                            hint={'Название заказа'}
                            value={name}
                            onUpdateValue={setName}
                        />

                        <DateInput
                            hint={'Дедлайн'}
                            value={deadline}
                            onUpdateValue={setDeadline}
                        />

                    </VStack>

                    <MainButton
                        title={'Создать заказ'}
                        onClick={createOrderFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateOrder;