import React, {useMemo} from 'react';
import {useLeadsStore} from "@/store/use-leads.store";
import {shallow} from "zustand/shallow";
import VStack from "@/components/layouts/vstack/v-stack";
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import classes from './leads-page.module.css'
import {FullscreenModal, PrimaryButton} from "@trcitw/stardev-uikit-lib";
import {useCreateCustomValues} from "@/hooks/use-create-custom-values";
import TemplateField from "@/components/template-field/template-field";
import {useBaseStore} from "@/store/use-base.store";
import {EntityTypes} from "@/data/enums/entity-types";
import {CreateLeadDto} from "@/data/dto/lead/create-lead.dto";

const CreateLead = () => {

    const {
        isCreateModelActive,
        dismissCreate,
        createLead
    } = useLeadsStore(state => state, shallow)

    const {
        fieldTemplates
    } = useBaseStore(state => state, shallow)

    const leadFields = useMemo(() => {
        return fieldTemplates.filter(i => i.availableEntityTypes?.find(f => f === EntityTypes.LEAD) !== undefined)
    }, [fieldTemplates])

    const {
        values,
        updateValue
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

                    <VStack gap={20}>
                        {
                            values.map((i, index) => (
                                <TemplateField
                                    key={index}
                                    type={i.fieldType}
                                    hint={i.name}
                                    value={i.value}
                                    onUpdate={val => updateValue(val, index)}
                                />
                            ))
                        }
                    </VStack>

                    <PrimaryButton
                        text={'Создать лид'}
                        onClick={createLeadFunc}
                    />
                </VStack>
            </OverlayScrollbarsComponent>
        </FullscreenModal>
    );
};

export default CreateLead;