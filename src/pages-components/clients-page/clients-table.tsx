import React from 'react';
import MainTh from "@/components/main-th/main-th";
import {useClientsStore} from "@/store/use-clients.store";
import {shallow} from "zustand/shallow";
import ClientRow from "@/pages-components/clients-page/client-row";

const ClientsTable = () => {

    const {
        clients
    } = useClientsStore(state => state, shallow)

    return (
        <table>
            <thead>
            <tr>
                <MainTh title={''}/>
                <MainTh title={'Клиент'}/>
                <MainTh title={'Создан'}/>
                <MainTh title={'Телефон'}/>
                <MainTh title={'Почта'}/>
                <MainTh title={'Телеграм'}/>
            </tr>
            </thead>

            <tbody>
            {
                clients.map(i => <ClientRow key={i.id} client={i}/>)
            }
            </tbody>
        </table>
    );
};

export default ClientsTable;