import React, {FC} from 'react';
import {OfferModel} from "@/data/models/offer/offer.model";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {prettyDateTime} from "@/utils/date-formatter";
import {useOffersStore} from "@/store/use-offers.store";
import {shallow} from "zustand/shallow";
import LabelButton from "@/components/buttons/label-button/label-button";
import {motion} from 'framer-motion'
import {useOfferPreviewStore} from "@/store/offer-preview/use-offer-preview.store";
import {useBaseStore} from "@/store/use-base.store";
import {StageTypes} from "@/data/enums/stage-types";
import {ProgressBar} from "@trcitw/stardev-uikit-lib";
import calcStageProgress from "@/hooks/calc-stage-progress";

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

    const {
        stages
    } = useBaseStore(state => state, shallow)

    const calcHours = () => {
        const seconds = offer.items
            ?.map(i => i.timeAmountSec ?? 0)
            .reduce((sum, current) => sum + current, 0) ?? 0
        return seconds / 3600
    }

    const progress = calcStageProgress(stages, StageTypes.OFFER, offer.stageId)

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

                <td width={200} style={{padding: 20}}>
                    <ProgressBar
                        progressPercent={progress}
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
                        `${offer.items?.length ?? 0} задач`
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