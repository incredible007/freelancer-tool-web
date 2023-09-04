import {OfferModel} from "@/data/models/offer.model";
import {NoteModel} from "@/data/models/note.model";
import {LeadCommentModel} from "@/data/models/lead-comment.model";
import {ContactModel} from "@/data/models/contact.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {TaskModel} from "@/data/models/task.model";
import {LeadActivityModel} from "@/data/models/lead-activity.model";

export interface LeadModel {
    id: number
    createdAt?: Date
    name?: string
    secondName?: string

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
}