import React, {FC, useRef, useState} from 'react';
import {AnimatePresence} from "framer-motion";
import VStack from "@/components/layouts/vstack/v-stack";
import Calendar from "react-calendar";
import {prettyDate} from "@/utils/date-formatter";
import classes from './date-input.module.css'
import 'react-calendar/dist/Calendar.css';

interface DateInputProps {
    value?: Date
    hint?: string
    onUpdateValue?: (val: Date) => void
}

const DateInput: FC<DateInputProps> = ({
                                           value,
                                           onUpdateValue = () => {},
                                           hint = 'Дата рождения'
                                       }) => {

    const [focused, setFocus] = useState(false)
    const [showCalendar, setShowCalendar] = useState(false)
    const refWrapper = useRef<HTMLDivElement>(null)

    const selectDate = (val: any) => {
        onUpdateValue(val)
        setFocus(false)
        setShowCalendar(false)
    }

    return (
        <>

            <VStack position={'relative'}>
                <div
                    ref={refWrapper}
                    className={classes.wrapper}
                    style={{ borderColor: focused ? '#4F3FDE' : '#E9E9EA'}}
                >
                    <VStack
                        gap={4}
                        flexWrap={'nowrap'}
                        horizontalAlign={'flex-start'}
                    >
                        <label
                            className={classes.hint}
                        >
                            { hint }
                        </label>

                        <input
                            onClick={() => {
                                setFocus(true)
                                setShowCalendar(true)
                            }}
                            onFocus={() => {

                            }}
                            onBlur={() => {
                                // setFocus(false)
                                // setShowCalendar(false)
                            }}
                            value={prettyDate(value)}
                            className={classes.input}
                            placeholder={'09.09.2020'}
                        />
                    </VStack>
                </div>

                <AnimatePresence>
                    {
                        showCalendar &&
                        <VStack
                            zIndex={100}
                            position={'absolute'}
                            padding={`${(refWrapper.current?.offsetHeight ?? 0) + 10}px 0 0 0`}
                        >
                            <Calendar
                                allowPartialRange={false}
                                selectRange={false}
                                value={value}
                                onChange={(val, event) => selectDate(val)}
                            />
                        </VStack>
                    }
                </AnimatePresence>

            </VStack>

        </>
    );
};

export default DateInput;