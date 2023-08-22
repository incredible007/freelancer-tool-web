import React, {useEffect, useState} from 'react';
import {AnimatePresence} from "framer-motion";
import SystemNotificationModal from "@/components/system-notification-modal/system-notification-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import classes from "@/pages-components/task-templates-page/task-templates-page.module.css";
import HStack from "@/components/layouts/hstack/h-stack";
import IconInput from "@/components/inputs/icon-input/icon-input";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import OffersTable from "@/pages-components/offers-page/offers-table";
import {useTaskTemplatesStore} from "@/store/use-tasks-templates.store";
import {shallow} from "zustand/shallow";
import CreateTaskTemplate from "@/pages-components/task-templates-page/create-task-template";
import TaskTemplatesTable from "@/pages-components/task-templates-page/task-templates-table";
import ConfirmDeleteModal from "@/pages-components/task-templates-page/confirm-delete-modal";

const TaskTemplates = () => {

    const {
        messages,
        detachMessage,
        selectedTemplates,
        fetchTemplates,
        onDelete,
        onCreate,
        isFetching
    } = useTaskTemplatesStore(state => state, shallow)

    const [searchSearchValue, setSearchValue] = useState('')

    useEffect(() => {
        fetchTemplates()
    }, [])

    const searchFunc = (value: string) => {
        setSearchValue(value)
    }

    return (
        <>

            <CreateTaskTemplate/>

            <ConfirmDeleteModal/>

            <AnimatePresence>
                {
                    messages.map(i => (
                        <SystemNotificationModal
                            key={i.id}
                            notification={i}
                            onDetach={detachMessage}
                        />
                    ))
                }
            </AnimatePresence>

            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    padding={'30px 30px 30px 367px'}
                    gap={20}
                    height={'100vh'}
                    flexWrap={'nowrap'}
                >
                    <label
                        className={classes.createTitle}
                    >
                        Шаблоны задач
                    </label>

                    <HStack
                        width={'100%'}
                        horizontalAlign={'space-between'}
                    >
                        <IconInput
                            value={searchSearchValue}
                            placeholder={'Поиск по названию шаблона'}
                            onUpdateValue={searchFunc}
                        />

                        <HStack gap={20}>
                            {
                                selectedTemplates.length > 0 &&
                                <IconButton
                                    type={IconButtonType.DESTROY}
                                    onClick={onDelete}
                                />
                            }
                            <IconButton
                                type={IconButtonType.CREATE}
                                onClick={onCreate}
                            />
                            <IconButton
                                type={IconButtonType.REFRESH}
                                onClick={fetchTemplates}
                            />
                        </HStack>
                    </HStack>

                    {
                        isFetching ?
                            <label>
                                Загрузка...
                            </label>
                            :
                            <TaskTemplatesTable/>
                    }

                </VStack>
            </OverlayScrollbarsComponent>
        </>
    );
};

export default TaskTemplates;