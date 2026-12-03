import { configureStore } from '@reduxjs/toolkit'

import Contato from '../models/Contato'
import contatosReducer from './reducers/contatos'
import { isValidEmail, isValidName, isValidPhone } from '../utils/contactValidation'

const CONTACTS_STORAGE_KEY = 'contact-manager:contacts'

const loadContacts = (): Contato[] | undefined => {
    if (typeof window === 'undefined') {
        return undefined
    }

    try {
        const storedContacts = window.localStorage.getItem(CONTACTS_STORAGE_KEY)

        if (!storedContacts) {
            return undefined
        }

        const parsedContacts = JSON.parse(storedContacts)

        if (!Array.isArray(parsedContacts)) {
            return undefined
        }

        const ids = new Set<number>()
        return parsedContacts.filter((item: unknown): item is Contato => {
            if (!item || typeof item !== 'object') return false
            const c = item as Partial<Contato>
            if (typeof c.id !== 'number' || !Number.isSafeInteger(c.id) || c.id <= 0 || ids.has(c.id) ||
                typeof c.nome !== 'string' || !isValidName(c.nome) ||
                typeof c.email !== 'string' || !isValidEmail(c.email) ||
                typeof c.telefone !== 'string' || !isValidPhone(c.telefone)) return false
            ids.add(c.id)
            return true
        }).map(({ id, nome, email, telefone }: Contato) => ({ id, nome, email, telefone }))
    } catch (error) {
        console.error('Unable to load contacts from localStorage:', error)

        return undefined
    }
}

const storedContacts = loadContacts()

export const store = configureStore({
    reducer: {
        contatos: contatosReducer
    },
    preloadedState: storedContacts
        ? {
            contatos: {
                itens: storedContacts
            }
        }
        : undefined
})

store.subscribe(() => {
    if (typeof window === 'undefined') {
        return
    }

    try {
        const contacts = store.getState().contatos.itens

        window.localStorage.setItem(
            CONTACTS_STORAGE_KEY,
            JSON.stringify(contacts)
        )
    } catch (error) {
        console.error('Unable to save contacts to localStorage:', error)
    }
})

export type RootReducer = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch