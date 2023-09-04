import React from 'react';
import MainTh from "@/components/main-th/main-th";
import LeadRow from "@/pages-components/leads-page/lead-row";
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import OfferRow from "@/pages-components/offers-page/offer-row";
import {AnimatePresence} from "framer-motion";

const OffersTable = () => {

    const {
        offers
    } = useOffersStore(state => state, shallow)

    return (
        <table>
            <thead>
            <tr>
                <MainTh title={''}/>
                <MainTh title={'Предложение'}/>
                <MainTh title={'Создано'}/>
                <MainTh title={'Клиент или лид'}/>
                <MainTh title={'Количество задач'}/>
                <MainTh title={'Затраты в трудочасах'}/>
            </tr>
            </thead>

            <tbody>
            <AnimatePresence initial={false}>
                {
                    offers.map(i => <OfferRow key={i.id} offer={i}/>)
                }
            </AnimatePresence>
            </tbody>
        </table>
    );
};

export default OffersTable;