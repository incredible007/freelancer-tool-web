import React, {FC} from 'react';
import {CreateOfferServiceTaskDto} from "@/data/dto/create-offer-service-task.dto";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import classes from '../offers-page.module.css'
import { FormatMoney } from "format-money-js";
import {FormatMoneyParse} from "format-money-js/src/format-money";

interface ServiceTaskProps {
    task: CreateOfferServiceTaskDto
    onEdit: () => void
    onDestroy: () => void
}

const ServiceTask: FC<ServiceTaskProps> = ({ task, onDestroy, onEdit  }) => {

    const fm = new FormatMoney({
        decimals: 2
    })
    const moneyAmount = fm.from(
        task.price ?? 0,
        {
            symbol: '₽',
            append: false
        },
        true
    )
    const parse: FormatMoneyParse | undefined = moneyAmount as FormatMoneyParse

    return (
        <>

            <VStack width={'100%'} gap={20}>
                <HStack horizontalAlign={'space-between'}>

                    <VStack horizontalAlign={'flex-start'} gap={6}>
                        <label
                            className={classes.description}
                        >
                            { task.name }
                        </label>
                        <label
                            className={classes.caption}
                        >
                            { task.description }
                        </label>
                        <HStack gap={14} verticalAlign={'center'}>
                            <label
                                className={classes.amountTitle}
                            >
                                {
                                    `${parse.fullAmount} ${parse.symbol}`
                                }
                            </label>
                            <label
                                className={classes.timeTitle}
                            >
                                { (task.timeAmountSec ?? 0)/ 3600 } трудочасов
                            </label>
                        </HStack>
                    </VStack>

                    <HStack gap={17}>
                        <IconButton
                            type={IconButtonType.EDIT}
                            onClick={onEdit}
                        />
                        <IconButton
                            type={IconButtonType.DESTROY}
                            onClick={onDestroy}
                        />
                    </HStack>
                </HStack>

                <div
                    className={classes.taskWrapper}
                >
                    <VStack gap={15} horizontalAlign={'flex-start'}>
                        {
                            task.offerServiceSubtasks?.map(i => (
                                <label
                                    className={classes.subtaskTitle}
                                >
                                    { i.name }
                                </label>
                            ))
                        }
                    </VStack>
                </div>

            </VStack>

        </>
    );
};

export default ServiceTask;