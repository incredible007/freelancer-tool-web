import {FieldTypes} from "@/data/enums/field-types";
import {CustomEnumModel} from "@/data/models/custom-enum.model";
import {ClientModel} from "@/data/models/client.model";
import {CustomFieldTemplateModel} from "@/data/models/custom-field-template.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {InvoiceItemModel} from "@/data/models/invoice-item.model";
import {LeadModel} from "@/data/models/lead/lead.model";
import {NoteModel} from "@/data/models/note.model";
import {OfferModel} from "@/data/models/offer/offer.model";
import {OfferItemModel} from "@/data/models/offer/offer-item.model";
import {OrderModel} from "@/data/models/order.model";
import {TaskModel} from "@/data/models/task.model";

export interface CustomFieldValueModel {
    id: number
    fieldType?: FieldTypes
    name?: string
    order?: number
    value?: string | boolean | number | object | string[] | object[]
    isHidden?: boolean
    customFieldTemplateId?: number
    leadId?: number
    offerId?: number
    invoiceId?: number
    clientId?: number
    taskId?: number
    orderId?: number
    noteId?: number
    offerItemId?: number
    invoiceItemId?: number
    isSingleSelectEnum?: boolean
    customEnums?: CustomEnumModel[]
    client?: ClientModel
    customFieldTemplate?: CustomFieldTemplateModel
    invoice?: InvoiceModel
    invoiceItem?: InvoiceItemModel
    lead?: LeadModel
    note?: NoteModel
    offer?: OfferModel
    offerItem?: OfferItemModel
    orderModel?: OrderModel
    task?: TaskModel
}