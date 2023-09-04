import React, {FC} from 'react';
import {OfferModel} from "@/data/models/offer.model";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import classes from "./offers-page.module.css";
import {prettyDateTime} from "@/utils/date-formatter";
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import LabelButton from "@/components/buttons/label-button/label-button";
import { motion } from 'framer-motion'
import {useOfferPreviewStore} from "@/store/use-offer-preview.store";

interface OfferRowProps {
    offer: OfferModel
}

const OfferRow: FC<OfferRowProps> = ({ offer }) => {

    const {
        updateOfferSelection,
        selectedOffers
    } = useOffersStore(state => state, shallow)

    const {
        showOfferPreview
    } = useOfferPreviewStore(state => state, shallow)

    const calcHours = () => {
        const seconds = offer.offerServiceTasks
            ?.map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0) ?? 0
        return seconds / 3600
    }

    return (
        <>
            <motion.tr
                initial={{ opacity: 0, y: '-100%' }}
                animate={{ opacity: 1, y: '0%'  }}
                transition={{duration: 2.0, type: 'spring'}}
                exit={{ opacity: 0 }}
            >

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
                    { prettyDateTime(offer.createdAt) }
                </td>

                <td>
                    {
                        offer.client?.name || offer.lead?.name
                    }
                </td>

                <td>
                    {
                        `${offer.offerServiceTasks?.length ?? 0} задач`
                    }
                </td>

                <td>
                    {
                        `${calcHours()} трудочасов`
                    }
                </td>


            </motion.tr>
        </>
    );
};

export default OfferRow;