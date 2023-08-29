import {OfferModel} from "@/data/models/offer.model";
import {NoteModel} from "@/data/models/note.model";
import {LeadCommentModel} from "@/data/models/lead-comment.model";
import {ContactModel} from "@/data/models/contact.model";
import {InvoiceModel} from "@/data/models/invoice.model";
import {TaskModel} from "@/data/models/task.model";

export interface LeadModel {
    id: number
    createdAt?: Date
    name?: string
    secondName?: string

    comments?: LeadCommentModel[]
    offers?: OfferModel[]
    notes?: NoteModel[]
    contacts?: ContactModel[]
    invoices?: InvoiceModel[]
    tasks?: TaskModel[]
}