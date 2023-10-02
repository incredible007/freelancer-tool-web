import React, {FC, useEffect, useState} from 'react';
import {CreateInvoiceDto} from "@/data/dto/invoices/create-invoice.dto";
import classes from './create-invoice-modal.module.css'
import {ClientModel} from "@/data/models/client.model";
import {LeadModel} from "@/data/models/lead/lead.model";
import {OfferModel} from "@/data/models/offer/offer.model";
import {BankDetailModel} from "@/data/models/bank-detail.model";
import {CreateInvoiceItemDto} from "@/data/dto/invoices/create-invoice-item.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import MultilineInput from "@/components/inputs/multiline-input/multiline-input";
import BankDetailsSelect from "@/common/bank-details-select/bank-details-select";
import ClientSelect from "@/common/client-select/client-select";
import LeadSelect from "@/common/lead-select/lead-select";
import OfferSelect from "@/common/offer-select/offer-select";
import StickyHeader from "@/components/sticky-header/sticky-header";
import MainTh from "@/components/main-th/main-th";
import SimpleInput from "@/components/inputs/simple-input/simple-input";
import SimpleTextarea from "@/components/inputs/simple-textarea/simple-textarea";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import SmallButton from "@/components/buttons/small-button/small-button";
import MainButton from "@/components/buttons/main-button/main-button";

interface CreateInvoiceModalProps {
    initialClient?: ClientModel
    initialLead?: LeadModel
    isActive?: boolean
    onDismiss?: () => void
    onCreate?: (dto: CreateInvoiceDto) => void
}

const CreateInvoiceModal: FC<CreateInvoiceModalProps> = ({
                                                             initialClient,
                                                             initialLead,
                                                             isActive = false,
                                                             onCreate = () => {},
                                                             onDismiss = () => {}
                                                         }) => {

    const [description, setDescription] = useState<string>()
    const [client, setClient] = useState<ClientModel>()
    const [lead, setLead] = useState<LeadModel>()
    const [offer, setOffer] = useState<OfferModel>()
    const [bankDetail, setBankDetail] = useState<BankDetailModel>()
    const [invoicesItems, setInvoicesItems] = useState<CreateInvoiceItemDto[]>([])

    useEffect(() => {
        setClient(initialClient)
        setLead(initialLead)
    }, [initialClient, initialLead])

    const createInvoiceFunc = () => {
        const totalAmount = invoicesItems
            .map(i => i.costTotal ?? 0)
            .reduce((sum, current) => sum + current, 0)

        const dto: CreateInvoiceDto = {
            description: description,
            clientId: client?.id,
            leadId: lead?.id,
            bankDetailId: bankDetail?.id,
            amount: totalAmount,
            invoiceItems: invoicesItems,
            offerToInvoices: [
                {
                    offerId: offer?.id
                }
            ],
        }
        onCreate(dto)
    }

    const updateInvoiceItem = (dto: CreateInvoiceItemDto, indexDto: number) => {
        const inArr = invoicesItems.at(indexDto)
        const calcDto = {
            ...inArr,
            costTotal: ((dto.costPerUnit ?? inArr?.costPerUnit) ?? 0) * ((dto.amount ?? inArr?.amount) ?? 0),
            ...dto,
        }
        setInvoicesItems([
            ...invoicesItems.map((i, index) => index === indexDto ? calcDto : i)
        ])
    }

    const destroyItem = (indexDestroy: number) => {
        setInvoicesItems([
            ...invoicesItems.filter((i, index) => index !== indexDestroy)
        ])
    }

    return (
        <FullscreenModal
            onDismiss={onDismiss}
            isActive={isActive}
        >
            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    padding={30}
                    gap={20}
                    width={'80vw'}
                    maxHeight={'85vh'}
                >

                    <label>
                        Создание счета
                    </label>

                    <MultilineInput
                        value={description}
                        height={120}
                        onUpdateValue={setDescription}
                        hint={'Описание счета'}
                    />

                    <BankDetailsSelect
                        selected={bankDetail}
                        onUpdate={setBankDetail}
                    />

                    <ClientSelect
                        selected={client}
                        onUpdate={setClient}
                    />

                    <LeadSelect
                        selected={lead}
                        onUpdate={setLead}
                    />

                    <OfferSelect
                        selected={offer}
                        onUpdate={setOffer}
                    />

                    <table>
                        <StickyHeader>
                            <MainTh title={'name, description'}/>
                            <MainTh title={'costPerUnit'}/>
                            <MainTh title={'amount'}/>
                            <MainTh title={'discountPercent'}/>
                            <MainTh title={'vatPercent'}/>
                            <MainTh title={'costTotal'}/>
                            <MainTh title={''}/>
                        </StickyHeader>

                        <tbody>
                        {
                            invoicesItems.map((i, index) => (
                                <tr>
                                    <td className={classes.mouseTd} width={'40%'}>
                                        <VStack gap={10} padding={10}>
                                            <SimpleInput
                                                value={i.name}
                                                fontSize={16}
                                                fontWeight={500}
                                                onUpdate={val => updateInvoiceItem({ name: val }, index )}
                                            />
                                            <SimpleTextarea
                                                value={i.description}
                                                onUpdate={val => updateInvoiceItem({ description: val }, index )}
                                            />
                                        </VStack>
                                    </td>


                                    <td className={classes.mouseTd}>
                                        <SimpleInput
                                            value={i.costPerUnit}
                                            onUpdate={val => updateInvoiceItem({ costPerUnit: Number(val) }, index )}
                                            type={'number'}
                                        />
                                    </td>

                                    <td className={classes.mouseTd}>
                                        <SimpleInput
                                            value={i.amount}
                                            onUpdate={val => updateInvoiceItem({ amount: Number(val) }, index )}
                                            type={'number'}
                                        />
                                    </td>

                                    <td className={classes.mouseTd}>
                                        <SimpleInput
                                            value={i.discountPercent}
                                            onUpdate={val => updateInvoiceItem({ discountPercent: Number(val) }, index )}
                                            type={'number'}
                                        />
                                    </td>

                                    <td className={classes.mouseTd}>
                                        <SimpleInput
                                            value={i.vatPercent}
                                            onUpdate={val => updateInvoiceItem({ vatPercent: Number(val) }, index )}
                                            type={'number'}
                                        />
                                    </td>

                                    <td className={classes.mouseTd}>
                                        <SimpleInput
                                            value={i.costTotal}
                                            onUpdate={val => updateInvoiceItem({ costTotal: Number(val) }, index )}
                                            type={'number'}
                                        />
                                    </td>

                                    <td>
                                        <IconButton
                                            type={IconButtonType.DESTROY}
                                            onClick={() => destroyItem(index)}
                                        />
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>

                    <SmallButton
                        title={'Добавить ещё'}
                        onClick={() => setInvoicesItems([...invoicesItems, {}])}
                    />

                    <MainButton
                        title={'Создать счет'}
                        onClick={createInvoiceFunc}
                        isDisable={invoicesItems.length < 1}
                    />
                </VStack>
            </OverlayScrollbarsComponent>

        </FullscreenModal>
    );
};

export default CreateInvoiceModal;