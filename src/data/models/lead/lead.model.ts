import {OfferModel} from "@/data/models/offer/offer.model";
import {NoteModel} from "@/data/models/note.model";
import {ContactModel} from "@/data/models/contact.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {TaskModel} from "@/data/models/task.model";
import {LeadActivityModel} from "@/data/models/lead/lead-activity.model";
import {StageModel} from "@/data/models/stage.model";
import {CustomFieldValueModel} from "@/data/models/custom-field-value.model";

export interface LeadModel {
    id: number
    createdAt?: Date
    name?: string
    secondName?: string
    stageId?: number

    _count?: {
        offers?: number
        invoices?: number,
        tasks?: number
    }

    leadActivity?: LeadActivityModel[]
    offers?: OfferModel[]
    notes?: NoteModel[]
    contacts?: ContactModel[]
    invoices?: InvoiceModel[]
    tasks?: TaskModel[]
    stage?: StageModel
    customFieldValues?: CustomFieldValueModel[]
}