import React, {FC, useEffect, useState} from 'react';
import {ClientModel} from "@/data/models/client.model";
import {BankDetailModel} from "@/data/models/bank-detail.model";
import useSearchDebounce from "@/hooks/use-search-debounce";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./bank-details-select.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import {AnimatePresence, motion} from "framer-motion";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {BankDetailsRepository} from "@/data/repositories/bank-details.repository";

interface BankDetailsSelectProps {
    selected?: BankDetailModel
    hint?: string
    onUpdate?: (value: ClientModel) => void
}

const BankDetailsSelect: FC<BankDetailsSelectProps> = ({
                                                           selected,
                                                           onUpdate = () => {},
                                                           hint = 'Выберите банковские реквизиты'
                                                       }) => {

    const [searchedDetails, setSearchDetails] = useState<BankDetailModel[]>([])
    const [selectedDetail, setSelectedDetail] = useState<BankDetailModel>()
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        setSelectedDetail(selected)
    }, [selected])

    useEffect(() => {
        search()
    }, [debounceVal])

    const search = async () => {
        const clients = await BankDetailsRepository.searchBankDetails(debounceVal)
        setSearchDetails(clients)
    }

    const onUpdateDetail = (client: ClientModel) => {
        setSelectedDetail(client)
        onUpdate(client)
    }

    return (
        <>
            <VStack
                gap={0}
                width={'100%'}
            >
                <div
                    className={classes.wrapper}
                    style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
                >
                    <HStack
                        horizontalAlign={'space-between'}
                        flexWrap={'nowrap'}
                        verticalAlign={'center'}
                        width={'100%'}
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
                            selectedDetail &&
                            <div
                                className={classes.selectedClientWrapper}
                                onClick={() => setContextShow(!isShowContext)}
                            >
                                <VStack
                                    gap={3}
                                >
                                    <label style={{pointerEvents: "none"}}>
                                        { selectedDetail?.bankName ?? 'Без имени' }
                                    </label>
                                    <label style={{pointerEvents: "none"}}>
                                        { selectedDetail?.accountNumber ?? 'Без номера' }
                                    </label>
                                </VStack>

                            </div>

                        }
                    </HStack>
                </div>

                <AnimatePresence>
                    {
                        isShowContext &&
                        <VStack position={'relative'}>
                            <motion.div
                                className={classes.contextWrapper}
                                initial={{opacity: 0}}
                                animate={{opacity: 1}}
                                exit={{opacity: 0}}
                                onMouseLeave={() => setContextShow(false)}
                            >
                                {
                                    searchedDetails.length > 0 ?
                                        searchedDetails.map(bank => (
                                            <HStack
                                                horizontalAlign={'flex-start'}
                                                gap={10}
                                                verticalAlign={'center'}
                                                flexWrap={"nowrap"}
                                                width={'100%'}
                                            >
                                                <MainCheckbox
                                                    selected={bank.id === selectedDetail?.id}
                                                    onUpdate={() => onUpdateDetail(bank)}
                                                />
                                                <VStack
                                                    gap={3}
                                                    maxWidth={'90%'}
                                                >
                                                    <label style={{textAlign: 'start'}}>
                                                        { bank?.bankName ?? 'Без имени' }
                                                    </label>
                                                    <label style={{textAlign: 'start'}}>
                                                        { bank?.accountNumber ?? 'Без номера' }
                                                    </label>
                                                </VStack>
                                            </HStack>
                                        ))
                                        :
                                        <label>
                                            Введите имя клиента для поиска
                                        </label>
                                }
                            </motion.div>
                        </VStack>
                    }
                </AnimatePresence>

            </VStack>
        </>
    );
};

export default BankDetailsSelect;