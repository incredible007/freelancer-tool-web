import React, {FC, useEffect, useState} from 'react';
import classes from './offer-select.module.css'
import {LeadModel} from "@/data/models/lead.model";
import useSearchDebounce from "@/hooks/use-search-debounce";
import {LeadsRepository} from "@/data/repositories/leads.repository";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";
import {AnimatePresence, motion} from "framer-motion";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {OfferModel} from "@/data/models/offer.model";
import {OffersRepository} from "@/data/repositories/offers.repository";

interface OfferSelectProps {
    selected?: OfferModel
    hint?: string
    onUpdate?: (value: OfferModel) => void
}

const OfferSelect: FC<OfferSelectProps> = ({
                                               selected,
                                               onUpdate = () => {},
                                               hint = 'Выберите предложение'
                                           }) => {

    const [searchedOffers, setSearchOffers] = useState<OfferModel[]>([])
    const [selectedOffer, setSelectedOffer] = useState<OfferModel>()
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        search()
    }, [debounceVal])

    useEffect(() => {
        setSelectedOffer(selected)
    }, [selected])

    const search = async () => {
        const clients = await OffersRepository.searchOffers(debounceVal)
        setSearchOffers(clients)
    }

    console.log(searchedOffers)

    const onUpdateOffer = (client: LeadModel) => {
        setSelectedOffer(client)
        onUpdate(client)
    }

    return (
        <VStack>
            <div
                className={classes.wrapper}
                style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
            >
                <HStack
                    horizontalAlign={'space-between'}
                    flexWrap={'nowrap'}
                    verticalAlign={'center'}
                >
                    <VStack
                        gap={4}
                        flexWrap={'nowrap'}
                        horizontalAlign={'flex-start'}
                        width={'100%'}
                    >
                        <label
                            className={classes.hint}
                        >
                            { hint }
                        </label>

                        <input
                            onFocus={() => setFocus(true)}
                            onBlur={() => setFocus(false)}
                            onClick={() => setContextShow(true)}
                            value={searchValue}
                            onChange={e => setSearchValue(e.target.value ?? '')}
                            className={classes.input}
                            placeholder={'Введите текст'}
                        />
                    </VStack>

                    {
                        selectedOffer &&
                        <label
                            className={classes.selectedClientWrapper}
                            onClick={() => setContextShow(!isShowContext)}
                        >
                            { selectedOffer?.name ?? 'Без имени' }
                        </label>
                    }
                </HStack>
            </div>

            <AnimatePresence>
                {
                    isShowContext &&
                    <VStack position={'relative'} zIndex={2}>
                        <motion.div
                            className={classes.contextWrapper}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            onMouseLeave={() => setContextShow(false)}
                        >
                            {
                                searchedOffers.length > 0 ?
                                    searchedOffers.map(c => (
                                        <HStack
                                            horizontalAlign={'flex-start'}
                                            gap={10}
                                            verticalAlign={'center'}
                                            flexWrap={"nowrap"}
                                            width={'100%'}
                                        >
                                            <MainCheckbox
                                                selected={c.id === selectedOffer?.id}
                                                onUpdate={() => onUpdateOffer(c)}
                                            />
                                            <VStack maxWidth={'80%'} gap={3}>
                                                <label
                                                    style={{textAlign: 'start'}}
                                                >
                                                    { c.name }
                                                </label>
                                                <label
                                                    style={{textAlign: 'start', fontSize: 10}}
                                                >
                                                    { c.client?.name ?? c.lead?.name }
                                                </label>
                                            </VStack>

                                        </HStack>
                                    ))
                                    :
                                    <label>
                                        Введите название предложения для поиска
                                    </label>
                            }
                        </motion.div>
                    </VStack>
                }
            </AnimatePresence>
        </VStack>
    );
};

export default OfferSelect;