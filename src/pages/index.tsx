import VStack from "@/components/layouts/vstack/v-stack";
import React, {useState} from "react";
import {Reorder} from "framer-motion";
import TaskItem from "@/components/task-item/task-item";
import {TaskModel} from "@/data/models/task.model";

const data = [
    {
        id: 1, name: '1'
    },
    {
        id: 2, name: '2'
    },
    {
        id: 3, name: '3'
    }
]

export default function Home() {

    const [tasks, setTasks] = useState<TaskModel[]>(data)

    return (
        <>
            <VStack
                padding={'30px 30px 30px 367px'}
                gap={20}
                height={'100vh'}
                flexWrap={'nowrap'}
            >

                <Reorder.Group
                    style={{display: 'flex', gap: 10, flexWrap: 'nowrap', flexDirection: 'column' }}
                    onReorder={setTasks}
                    values={tasks}
                    axis="y"
                    as='div'
                >
                    {
                        tasks.map(i => (
                            <Reorder.Item
                                dragElastic={0.1}
                                value={i}
                                id={`${i.id}`}
                                key={i.id}
                                as='div'
                            >
                                <TaskItem
                                    task={i}
                                    // onCreateSubtask={createSubtask}
                                    // onUpdateSubtask={updateSubtask}
                                />
                            </Reorder.Item>
                        ))
                    }
                </Reorder.Group>
            </VStack>
        </>
    )
}
