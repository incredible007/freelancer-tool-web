import React, {useState} from 'react';
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import VStack from "@/components/layouts/vstack/v-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import MainButton from "@/components/buttons/main-button/main-button";
import classes from './leads-page.module.css'
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";

const CreateLead = () => {

    const {
        isCreateModelActive,
        dismissCreate,
        createLead
    } = useLeadsStore(state => state, shallow)

    const [phone, setPhone] = useState<string>()
    const [name, setName] = useState<string>()
    const [secondName, setSecondName] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [telegram, setTelegram] = useState<string>()

    const createLeadFunc = () => {
        const dto: CreateLeadDto = {
            phone: phone,
            name: name,
            clientSecondName: secondName,
            email: email,
            telegram: telegram
        }
        createLead(dto)
    }

    return (
        <FullscreenModal
            isActive={isCreateModelActive}
            onDismiss={dismissCreate}
        >
            <OverlayScrollbarsComponent
                options={ { scrollbars: { autoHide: 'scroll' } } }
                defer
            >
                <VStack
                    width={849}
                    minHeight={600}
                    maxHeight={'90vh'}
                    gap={60}
                    padding={60}
                    flexWrap={'nowrap'}
                >
                    <label className={classes.createTitle}>
                        { 'Создание лида' }
                    </label>

                    <VStack gap={20}>
                        <PhoneInput
                            value={phone}
                            onUpdateValue={setPhone}
                        />
                        <TextInput
                            hint={'Название лида'}
                            value={name}
                            onUpdateValue={setName}
                        />
                        <TextInput
                            hint={'Фамилия клиента'}
                            value={secondName}
                            onUpdateValue={setSecondName}
                        />
                        <TextInput
                            hint={'Почта'}
                            value={email}
                            onUpdateValue={setEmail}
                        />
                        <TextInput
                            hint={'Телеграм'}
                            value={telegram}
                            onUpdateValue={setTelegram}
                        />
                    </VStack>

                    <MainButton
                        title={'Создать лид'}
                        onClick={createLeadFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateLead;