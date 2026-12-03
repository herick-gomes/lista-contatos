import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
    itens: Contato[]
}

const initialState: ContatosState = {
    itens: [
        { nome: 'Alex Morgan', email: 'alex@example.com', telefone: '(21) 90000-0001', id: 1 },
        { nome: 'João Silva', email: 'joao@example.com', telefone: '(11) 90000-0002', id: 2 }
    ]
}

const contatosSlice = createSlice({
    name: 'contatos',
    initialState,
    reducers: {
        adicionar: (state, action: PayloadAction<Contato>) => {
            state.itens.push({ ...action.payload })
        },

        remover: (state, action: PayloadAction<number>) => {
            state.itens = state.itens.filter(
                (contato) => contato.id !== action.payload
            )
        },

        editar: (state, action: PayloadAction<Contato>) => {
            const index = state.itens.findIndex(
                (contato) => contato.id === action.payload.id
            )

            if (index >= 0) {
                state.itens[index] = { ...action.payload }
            }
        }
    }
})

export const { adicionar, remover, editar } = contatosSlice.actions

export default contatosSlice.reducer