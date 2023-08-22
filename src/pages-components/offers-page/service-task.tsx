import React, {FC} from 'react';
import {CreateOfferServiceTaskDto} from "@/data/dto/offer/create-offer-service-task.dto";
import VStack from "@/components/layouts/vstack/v-stack";
import HStack from "@/components/layouts/hstack/h-stack";
import IconButton, {IconButtonType} from "@/components/buttons/icon-button/icon-button";
import classes from './offers-page.module.css'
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
                <HStack horizontalAlign={'space-between'} flexWrap={'nowrap'}>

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

                    <HStack gap={17} flexWrap={'nowrap'}>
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
                            (task.offerServiceSubtasks?.length ?? 0) > 0 ?
                                task.offerServiceSubtasks?.map((i, index)=> (
                                    <label
                                        className={classes.subtaskTitle}
                                    >
                                        { `${index + 1}. ${i.name}` }
                                    </label>
                                ))
                                :
                                <label>
                                    Без подзадач
                                </label>
                        }
                    </VStack>
                </div>

            </VStack>

        </>
    );
};

export default ServiceTask;