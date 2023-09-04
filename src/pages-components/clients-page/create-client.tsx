import React, {useState} from 'react';
import classes from './clients-page.module.css'
import {shallow} from "zustand/shallow";
import {useClientsStore} from "@/store/use-clients.store";
import {CreateClientDto} from "@/data/dto/clients/create-client.dto";
import FullscreenModal from "@/components/fullscreen-modal/fullscreen-modal";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import PhoneInput from "@/components/inputs/phone-input/phone-input";
import TextInput from "@/components/inputs/text-input/text-input";
import MainButton from "@/components/buttons/main-button/main-button";
import HStack from "@/components/layouts/hstack/h-stack";

const CreateClient = () => {

    const {
        isCreateModelActive,
        dismissCreate,
        createClient
    } = useClientsStore(state => state, shallow)

    const [phone, setPhone] = useState<string>()
    const [name, setName] = useState<string>()
    const [secondName, setSecondName] = useState<string>()
    const [email, setEmail] = useState<string>()
    const [telegram, setTelegram] = useState<string>()

    const createClientFunc = () => {
        const dto: CreateClientDto = {
            phone: phone,
            clientName: name,
            clientSecondName: secondName,
            email: email,
            telegram: telegram
        }
        createClient(dto)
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
                    <HStack horizontalAlign={'center'}>
                        <label className={classes.createTitle}>
                            { 'Создание клиента' }
                        </label>
                    </HStack>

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
                        title={'Создать клиента'}
                        onClick={createClientFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateClient;