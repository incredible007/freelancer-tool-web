import React, {FC, useEffect, useState} from 'react';
import {ClientModel} from "@/data/models/client.model";
import classes from './client-select.module.css'
import { AnimatePresence, motion } from 'framer-motion'
import VStack from "@/components/layouts/vstack/v-stack";
import useSearchDebounce from "@/hooks/use-search-debounce";
import HStack from "@/components/layouts/hstack/h-stack";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import {ClientsRepository} from "@/data/repositories/clients.repository";

interface ClientSelectProps {
    selected?: ClientModel
    hint?: string
    onUpdate?: (value: ClientModel) => void
}

const ClientSelect: FC<ClientSelectProps> = ({
                                                 selected,
                                                 onUpdate = () => {},
                                                 hint = 'Выберите клиента'
                                             }) => {

    const [searchedClients, setSearchClients] = useState<ClientModel[]>([])
    const [selectedClient, setSelectedClient] = useState<ClientModel>()
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        setSelectedClient(selected)
    }, [selected])

    useEffect(() => {
        search()
    }, [debounceVal])

    const search = async () => {
        const clients = await ClientsRepository.searchClients(debounceVal)
        setSearchClients(clients)
        setContextShow(true)
    }

    const onUpdateClient = (client: ClientModel) => {
        setSelectedClient(client)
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
                            selectedClient &&
                            <label
                                className={classes.selectedClientWrapper}
                                onClick={() => setContextShow(!isShowContext)}
                            >
                                { selectedClient?.name ?? 'Без имени' }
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
                                    searchedClients.length > 0 ?
                                        searchedClients.map(c => (
                                            <HStack
                                                horizontalAlign={'flex-start'}
                                                gap={10}
                                                verticalAlign={'center'}
                                                flexWrap={"nowrap"}
                                                width={'100%'}
                                            >
                                                <MainCheckbox
                                                    selected={c.id === selectedClient?.id}
                                                    onUpdate={() => onUpdateClient(c)}
                                                />
                                                <label
                                                    style={{maxWidth: '90%', textAlign: 'start'}}
                                                >
                                                    { c.name }
                                                </label>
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

export default ClientSelect;