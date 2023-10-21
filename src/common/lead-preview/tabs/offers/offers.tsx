import React, {useEffect, useState} from 'react';
import MainLoader from "@/components/main-loader/main-loader";
import StickyHeader from "@/components/sticky-header/sticky-header";
import MainTh from "@/components/main-th/main-th";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import LabelButton from "@/components/buttons/label-button/label-button";
import {useLeadPreviewStore} from "@/store/lead-preview/use-lead-preview.store";
import {shallow} from "zustand/shallow";
import {makeId} from "@/utils/make-id";
import {SystemNotificationTypes} from "@/data/enums/system-notification-types";
import {OfferModel} from "@/data/models/offer/offer.model";
import {OffersRepository} from "@/data/repositories/offers.repository";
import classes from "./offers.module.css";
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";

const Offers = () => {

    const [isFetching, setFetching] = useState(false)
    const [offers, setOffers] = useState<OfferModel[]>([])

    const {
        appendMessage,
        lead,
        selectedOffers,
        updateOfferSelection
    } = useLeadPreviewStore(state => state, shallow)

    const {
        showOfferPreview
    } = useOfferPreviewStore(state => state, shallow)

    useEffect(() => {
        fetchOffers()
    }, [])

    const fetchOffers = async () => {
        setFetching(true)
        try {
            const offers = await OffersRepository.fetchLeadOffers(lead?.id, { take: 100 })
            setOffers(offers)
        } catch (e) {
            appendMessage({ id: makeId(), message: `${e}`, type: SystemNotificationTypes.ERROR})
        }
        setFetching(false)
    }

    const calcHours = (offer: OfferModel) => {
        const seconds = offer.items
            ?.map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0) ?? 0
        return seconds / 3600
    }

    return (
        <>
            {
                isFetching ?
                    <MainLoader/>
                    :
                    <table className={classes.table}>
                        <StickyHeader>
                            <MainTh title={''}/>
                            <MainTh title={'Предложение'}/>
                            <MainTh title={'Создано'}/>
                            <MainTh title={'Клиент или лид'}/>
                            <MainTh title={'Количество задач'}/>
                            <MainTh title={'Затраты в трудочасах'}/>
                        </StickyHeader>

                        <tbody>
                        {
                            offers.map(offer => (
                                <tr key={offer.id}>
                                    <td height={70}>
                                        <MainCheckbox
                                            selected={selectedOffers.find(i => i.id === offer.id) !== undefined}
                                            onUpdate={() => updateOfferSelection(offer)}
                                        />
                                    </td>

                                    <td>
                                        <LabelButton
                                            onClick={() => showOfferPreview(offer)}
                                            text={offer.name ?? 'Нет имени'}
                                        />
                                    </td>

                                    <td>
                                        {
                                            prettyDateTime(offer.createdAt)
                                        }
                                    </td>

                                    <td>
                                        {
                                            offer.client?.name || offer.lead?.name
                                        }
                                    </td>

                                    <td>
                                        {
                                            `${offer.items?.length ?? 0} задач`
                                        }
                                    </td>

                                    <td>
                                        {
                                            `${calcHours(offer)} трудочасов`
                                        }
                                    </td>
                                </tr>
                            ))
                        }
                        </tbody>
                    </table>
            }
        </>
    );
};

export default Offers;