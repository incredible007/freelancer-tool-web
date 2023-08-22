import React, {FC, useEffect, useState} from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./lead-select.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import {AnimatePresence, motion} from "framer-motion";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import useSearchDebounce from "@/hooks/use-search-debounce";
import {LeadModel} from "@/data/models/lead.model";
import {LeadsRepository} from "@/data/repositories/leads-repository";

interface LeadSelectProps {
    selected?: LeadModel
    hint?: string
    onUpdate?: (value: LeadModel) => void
}

const LeadSelect: FC<LeadSelectProps> = ({
                                             selected,
                                             onUpdate = () => {},
                                             hint = 'Выберите лида'
                                         }) => {

    const [searchedLeads, setSearchLeads] = useState<LeadModel[]>([])
    const [selectedLead, setSelectedLead] = useState<LeadModel>()
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        search()
    }, [debounceVal])

    useEffect(() => {
        setSelectedLead(selected)
    }, [selected])

    const search = async () => {
        const clients = await LeadsRepository.searchLeads(debounceVal)
        setSearchLeads(clients)
        setContextShow(true)
    }

    const onUpdateLead = (client: LeadModel) => {
        setSelectedLead(client)
        onUpdate(client)
    }

    return (
        <>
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
                                onClick={search}
                                value={searchValue}
                                onChange={e => setSearchValue(e.target.value ?? '')}
                                className={classes.input}
                                placeholder={'Введите текст'}
                            />
                        </VStack>

                        {
                            selectedLead &&
                            <label
                                className={classes.selectedClientWrapper}
                                onClick={() => setContextShow(!isShowContext)}
                            >
                                { selectedLead?.name ?? 'Без имени' }
                            </label>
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
                                    searchedLeads.length > 0 ?
                                        searchedLeads.map(c => (
                                            <HStack
                                                horizontalAlign={'flex-start'}
                                                gap={10}
                                                verticalAlign={'center'}
                                                flexWrap={"nowrap"}
                                                width={'100%'}
                                            >
                                                <MainCheckbox
                                                    selected={c.id === selectedLead?.id}
                                                    onUpdate={() => onUpdateLead(c)}
                                                />
                                                <label
                                                    style={{maxWidth: '80%', textAlign: 'start'}}
                                                >
                                                    { c.name }
                                                </label>
                                            </HStack>
                                        ))
                                        :
                                        <label>
                                            Введите имя лида для поиска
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

export default LeadSelect;