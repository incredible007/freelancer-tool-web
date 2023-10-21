import React, {FC, useMemo} from 'react';
import classes from './create-lead-modal.module.css'
import {useBaseStore} from "@/store/use-base.store";
import {shallow} from "zustand/shallow";
import {EntityTypes} from "@/data/enums/entity-types";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";
import {FullscreenModal, PrimaryButton} from "@trcitw/stardev-uikit-lib";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import VStack from "@/components/layouts/vstack/v-stack";
import TemplateField from "@/components/template-field/template-field";
import {Reorder} from "framer-motion";
import {useCreateCustomValues} from "@/hooks/use-create-custom-values";

interface CreateLeadModalProps {
    isCreateModelActive?: boolean
    dismissCreate?: () => void
    createLead?: (dto: CreateLeadDto) => void
}

const CreateLeadModal: FC<CreateLeadModalProps> = ({
                                                       isCreateModelActive = false,
                                                       dismissCreate = () => {},
                                                       createLead = () => {}
                                                   }) => {

    const {
        fieldTemplates
    } = useBaseStore(state => state, shallow)

    const leadFields = useMemo(
        () => fieldTemplates.filter(i => i.availableEntityTypes?.find(f => f === EntityTypes.LEAD) !== undefined),
        [fieldTemplates]
    )

    const {
        values,
        updateValue,
        updateValues
    } = useCreateCustomValues(leadFields)

    const createLeadFunc = () => {
        const dto: CreateLeadDto = {
            customFieldValues: values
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

                    <Reorder.Group
                        style={{display: 'flex', gap: 10, flexWrap: 'nowrap', flexDirection: 'column' }}
                        onReorder={updateValues}
                        values={values}
                        axis="y"
                        as='div'
                    >
                        {
                            values.map((i, index) => (
                                <Reorder.Item
                                    dragElastic={0.1}
                                    value={i}
                                    key={i.key}
                                    as='div'
                                >
                                    <TemplateField
                                        key={index}
                                        type={i.fieldType}
                                        hint={i.name}
                                        value={i.value}
                                        enumValues={i.customEnums}
                                        selectedEnumValues={i.selectedEnumValues}
                                        isEnumSingleSelect={i.isSingleSelectEnum}
                                        onUpdate={val => updateValue(val, index, i.order)}
                                    />
                                </Reorder.Item>
                            ))
                        }
                    </Reorder.Group>

                    <PrimaryButton
                        text={'Создать лид'}
                        onClick={createLeadFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateLeadModal;