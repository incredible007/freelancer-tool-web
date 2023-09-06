import React, {FC, useEffect, useState} from 'react';
import {TaskTemplateModel} from "@/data/models/task-template.model";
import useSearchDebounce from "@/hooks/use-search-debounce";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "./task-template-append-select.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import {AnimatePresence, motion} from "framer-motion";
import {TaskTemplatesRepository} from "@/data/repositories/task-templates.repository";
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";

interface TaskTemplateAppendSelect {
    hint?: string
    onAppend: (task: TaskTemplateModel) => void
}

const TaskTemplateAppendSelect: FC<TaskTemplateAppendSelect> = ({ onAppend, hint = 'Поиск по шаблону задачи' }) => {

    const [searchedTemplates, setSearchTemplates] = useState<TaskTemplateModel[]>([])
    const [focused, setFocus] = useState(false)
    const [isShowContext, setContextShow] = useState(false)
    const [searchValue, setSearchValue] = useState('')

    const debounceVal = useSearchDebounce(searchValue, 500)

    useEffect(() => {
        search()
    }, [debounceVal])

    const search = async () => {
        const clients = await TaskTemplatesRepository.searchTemplates(debounceVal)
        setSearchTemplates(clients)
    }

    return (
        <VStack width={'100%'}>
            <div
                className={classes.wrapper}
                style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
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
                                searchedTemplates.length > 0 ?
                                    searchedTemplates.map(c => (
                                        <HStack
                                            horizontalAlign={'flex-start'}
                                            gap={10}
                                            verticalAlign={'center'}
                                            flexWrap={"nowrap"}
                                            width={'100%'}
                                        >
                                            <img
                                                src='/icons/append_icon.svg'
                                                onClick={() => onAppend(c)}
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
                                        Введите имя шаблона для поиска
                                    </label>
                            }
                        </motion.div>
                    </VStack>
                }
            </AnimatePresence>
        </VStack>
    );
};

export default TaskTemplateAppendSelect;