import React, {FC} from 'react';
import {ClientModel} from "@/data/models/client.model";
import {useClientsStore} from "@/store/use-clients.store";
import {shallow} from "zustand/shallow";
import MainCheckbox from "@/components/main-checkbox/main-checkbox";
import classes from "./clients-page.module.css";
import {prettyDateTime} from "@/utils/date-formatter";
import {ContactTypes} from "@/data/enums/contact-types";
import LabelButton from "@/components/buttons/label-button/label-button";

interface ClientRowProps {
    client: ClientModel
}

const ClientRow: FC<ClientRowProps> = ({ client }) => {

    const {
        onShowPreview,
        selectedClients,
        updateClientSelection
    } = useClientsStore(state => state, shallow)

    return (
        <tr>
            <td height={70}>
                <MainCheckbox
                    selected={selectedClients.find(i => i.id === client.id) !== undefined}
                    onUpdate={() => updateClientSelection(client)}
                />
            </td>

            <td>
                <LabelButton
                    onClick={() => onShowPreview(client)}
                    text={client.name ?? 'Нет имени'}
                />
            </td>

            <td>
                { prettyDateTime(client.createdAt) }
            </td>

            <td>
                {
                    client.contacts?.find(i => i.contactType === ContactTypes.PHONE_TYPE)?.value ?? 'Undefined'
                }
            </td>

            <td>
                {
                    client.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value ?? 'Undefined'
                }
            </td>

            <td>
                {
                    client.contacts?.find(i => i.contactType === ContactTypes.EMAIL_TYPE)?.value ?? 'Undefined'
                }
            </td>
        </tr>
    );
};

export default ClientRow;