import React, {FC, useEffect, useState} from 'react';
import classes from './offer-item.module.css'
import HStack from "@/components/layouts/hstack/h-stack";
import VStack from "@/components/layouts/vstack/v-stack";
import {AnimatePresence, motion, Reorder} from "framer-motion";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import {FormatMoney} from "format-money-js";
import {FormatMoneyParse} from "format-money-js/src/format-money";
import {UpdateOfferSubItemDto} from "@/data/dto/offer/update-offer-sub-item.dto";
import useUpdateOrder from "@/hooks/use-update-order";
import {OfferSubItemModel} from "@/data/models/offer/offer-sub-item.model";
import {CreateOfferSubItemDto} from "@/data/dto/offer/create-offer-sub-item.dto";

interface ServiceItemProps {
    title?: string
    description?: string
    amount?: number
    timeEstimationSec?: number
    subtasks?: OfferSubItemModel[]
    initExpanded?: boolean
    onPreviewClicked?: () => void
    onDestroy?: () => void
    onUpdateSubItemsOrder?: (arr: UpdateOfferSubItemDto[]) => void
}

const OfferItem: FC<ServiceItemProps> = ({
                                             title,
                                             description,
                                             amount,
                                             timeEstimationSec = 0,
                                             subtasks = [],
                                             initExpanded,
                                             onDestroy,
                                             onPreviewClicked = () => {},
                                             onUpdateSubItemsOrder = () => {}
                                         }) => {

    const [expanded, setExpanded] = useState(false)

    const {
        orderedValues,
        onReorder
    } = useUpdateOrder(subtasks, onUpdateSubItemsOrder)

    useEffect(() => {
        setExpanded(initExpanded ?? false)
    }, [])

    const fm = new FormatMoney({
        decimals: 2
    })
    const moneyAmount = fm.from(
        amount ?? 0,
        {
            symbol: '₽',
            append: false
        },
        true
    )
    const parse: FormatMoneyParse | undefined = moneyAmount as FormatMoneyParse

    const onPreviewClickedInn = (e: React.MouseEvent<HTMLLabelElement>) => {
        e.stopPropagation()
        onPreviewClicked()
    }

    return (
        <>
            <div
                className={classes.wrapper}
            >
                <HStack
                    width={'100%'}
                    horizontalAlign={'space-between'}
                    verticalAlign={'center'}
                >
                    <VStack gap={8}>
                        <label
                            className={classes.name}
                            onClick={onPreviewClickedInn}
                        >
                            { title }
                        </label>
                        <HStack
                            gap={5}
                            verticalAlign={'center'}
                        >
                            <label
                                className={classes.priceAmount}
                            >
                                {parse.fullAmount} {parse.symbol}
                            </label>
                            <label
                                className={classes.timeEstimationLabel}
                            >
                                { `${ timeEstimationSec / 3600 } трудочасов` }
                            </label>
                        </HStack>
                    </VStack>

                    <img
                        src={expanded ? '/icons/arrow_up_icon.svg' : '/icons/arrow_down_icon.svg'}
                        onClick={() => setExpanded(!expanded)}
                        className={classes.expandButton}
                    />
                </HStack>

                <AnimatePresence>
                    {
                        expanded &&
                        <motion.div
                            className={classes.expandWrapper}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            transition={{duration: 0.4, type: 'tween'}}
                            exit={{ height: 0, opacity: 0  }}
                        >
                            <label
                                className={classes.caption}
                            >
                                { description }
                            </label>

                            {
                                subtasks.length > 0 ?
                                    <Reorder.Group
                                        onReorder={onReorder}
                                        values={orderedValues}
                                        style={{display: 'flex', gap: 20, flexWrap: 'nowrap', flexDirection: 'column' }}
                                        axis="y"
                                        as='div'
                                    >
                                        <VStack
                                            gap={5}
                                            horizontalAlign={'flex-start'}
                                        >
                                            {
                                                orderedValues.map((i, index) => (
                                                    <Reorder.Item
                                                        value={i}
                                                        key={i.id}
                                                        dragElastic={0.1}
                                                        id={`${i.id}`}
                                                        as='div'
                                                    >
                                                        <div>
                                                            <label
                                                                className={classes.subtaskName}
                                                            >
                                                                { `${index + 1}. ${i.name}` }
                                                            </label>
                                                        </div>
                                                    </Reorder.Item>
                                                ))
                                            }
                                        </VStack>
                                    </Reorder.Group>
                                    :
                                    <label
                                        className={classes.subtaskName}
                                    >
                                        Без подзадач
                                    </label>
                            }

                            <IconButton
                                type={IconButtonType.DESTROY}
                                onClick={onDestroy}
                            />

                        </motion.div>
                    }
                </AnimatePresence>
            </div>
        </>
    );
};

export default OfferItem;