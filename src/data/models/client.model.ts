import {ClientCommentModel} from "@/data/models/client-comment.model";
import {OfferModel} from "@/data/models/offer/offer.model";
import {NoteModel} from "@/data/models/note.model";
import {ContactModel} from "@/data/models/contact.model";

export interface ClientModel {
    id: number
    createdAt?: Date
    name?: string
    secondName?: string

    clientComments?: ClientCommentModel[]
    offers?: OfferModel[]
    notes?: NoteModel[]
    contacts?: ContactModel[]
}