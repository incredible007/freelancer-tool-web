import Leads from "@/pages/leads";
import MoneyInput from "@/components/inputs/money-input/money-input";
import VStack from "@/components/layouts/vstack/v-stack";
import TextInput from "@/components/inputs/text-input/text-input";
import {useState} from "react";

export default function Home() {

    const [money, setMoney] = useState<number>()

    return (
        <>
            <VStack
                padding={'30px 30px 30px 367px'}
                gap={20}
                height={'100vh'}
                flexWrap={'nowrap'}
            >
                <MoneyInput
                    hint={'MoneyInput'}
                    value={money}
                    onUpdateValue={val => setMoney(val)}
                />

                <TextInput hint={'TextInput'}/>
            </VStack>
        </>
    )
}
