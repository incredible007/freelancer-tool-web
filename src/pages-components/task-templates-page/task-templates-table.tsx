import React from 'react';
import MainTh from "@/components/main-th/main-th";
import {useTaskTemplatesStore} from "@/store/use-tasks-templates.store";
import {shallow} from "zustand/shallow";
import TaskTemplateRow from "@/pages-components/task-templates-page/task-template-row";

const TaskTemplatesTable = () => {

    const {
        templates
    } = useTaskTemplatesStore(state => state, shallow)

    return (
        <table>
            <thead>
            <tr>
                <MainTh title={''}/>
                <MainTh title={'Шаблон'}/>
                <MainTh title={'Описание'}/>
                <MainTh title={'Оценка в часах'}/>
                <MainTh title={'Количество подзадач'}/>
            </tr>
            </thead>

            <tbody>
            {
                templates.map(i => <TaskTemplateRow key={i.id} template={i}/>)
            }
            </tbody>
        </table>
    );
};

export default TaskTemplatesTable;