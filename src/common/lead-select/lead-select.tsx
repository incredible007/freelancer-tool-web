import React, {FC, useEffect, useRef, useState} from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./lead-select.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import {AnimatePresence, motion} from "framer-motion";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import useSearchDebounce from "@/hooks/use-search-debounce";
import {LeadModel} from "@/data/models/lead/lead.model";
import {LeadsRepository} from "@/data/repositories/leads.repository";

interface LeadSelectProps {
    selected?: LeadModel
    hint?: string
    isEditable?: boolean
    onUpdate?: (value: LeadModel) => void
}

const LeadSelect: FC<LeadSelectProps> = ({
                                             selected,
                                             onUpdate = () => {},
                                             isEditable,
                                             hint = 'Выберите лида'
                                         }) => {

    const [searchedLeads, setSearchLeads] = useState<LeadModel[]>([])
    const [selectedLead, setSelectedLead] = useState<LeadModel>()
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        search()
    }, [debounceVal])

    useEffect(() => {
        setSelectedLead(selected)
    }, [selected])

    const isUnsaved = selected?.id !== selectedLead?.id

    const search = async () => {
        const clients = await LeadsRepository.searchLeads(debounceVal)
        setSearchLeads(clients)
    }

    const onCancel = () => {
        setSelectedLead(selected)
    }

    const onSave = () => {
        if (isUnsaved && selectedLead) {
            onUpdate(selectedLead)
        }
        setFocus(false)
        inputRef?.current?.blur()
    }

    return (
        <>
            <VStack>
                <div
                    className={classes.wrapper}
                    style={{ borderColor: focused ? '#4F3FDE' : isUnsaved ? '#F2C94C' : '#E9E9EA'}}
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
                                ref={inputRef}
                                onFocus={() => setFocus(true)}
                                onBlur={() => setFocus(false)}
                                onClick={() => setContextShow(true)}
                                value={searchValue}
                                onChange={e => setSearchValue(e.target.value ?? '')}
                                className={classes.input}
                                placeholder={'Введите текст'}
                            />
                        </VStack>

                        <HStack
                            gap={5}
                            verticalAlign={'center'}
                            flexWrap={'nowrap'}
                            maxWidth={'50%'}
                        >
                            {
                                selectedLead &&
                                <label
                                    className={classes.selectedClientWrapper}
                                    onClick={() => setContextShow(!isShowContext)}
                                >
                                    { selectedLead?.name ?? 'Без имени' }
                                </label>
                            }

                            {
                                (isEditable && isUnsaved) &&
                                <HStack
                                    gap={5}
                                    flexWrap={'nowrap'}
                                >
                                    <img
                                        src='/icons/cancel_icon.svg'
                                        onClick={onCancel}
                                        className={classes.contextButton}
                                    />

                                    <img
                                        src='/icons/save_icon.svg'
                                        onClick={onSave}
                                        className={classes.contextButton}
                                    />
                                </HStack>
                            }
                        </HStack>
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
                                                    onUpdate={() => setSelectedLead(c)}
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