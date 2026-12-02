import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Language = 'en-US' | 'pt-BR' | 'es'
export const languageKey = 'contact-manager:language'
const messages: Record<string, [string, string]> = {
  "Personal workspace": [
    "Espaço pessoal",
    "Espacio personal"
  ],
  "Workspace": [
    "Área de trabalho",
    "Espacio de trabajo"
  ],
  "All contacts": [
    "Todos os contatos",
    "Todos los contactos"
  ],
  "Overview": [
    "Visão geral",
    "Vista general"
  ],
  "contact safely stored on this device": [
    "contato salvo neste dispositivo",
    "contacto guardado en este dispositivo"
  ],
  "contacts safely stored on this device": [
    "contatos salvos neste dispositivo",
    "contactos guardados en este dispositivo"
  ],
  "Add new contact": [
    "Adicionar contato",
    "Añadir contacto"
  ],
  "Local data protection": [
    "Proteção de dados locais",
    "Protección de datos locales"
  ],
  "CONTACT DATABASE": [
    "BASE DE CONTATOS",
    "BASE DE CONTACTOS"
  ],
  "People": [
    "Pessoas",
    "Personas"
  ],
  "Keep the people that matter organized and easy to reach.": [
    "Organize as pessoas importantes e mantenha contato com facilidade.",
    "Organiza a las personas importantes y mantén el contacto fácilmente."
  ],
  "saved contact": [
    "contato salvo",
    "contacto guardado"
  ],
  "saved contacts": [
    "contatos salvos",
    "contactos guardados"
  ],
  "Search by name, email or phone...": [
    "Busque por nome, e-mail ou telefone...",
    "Busca por nombre, correo o teléfono..."
  ],
  "Search contacts": [
    "Buscar contatos",
    "Buscar contactos"
  ],
  "Clear search": [
    "Limpar busca",
    "Limpiar búsqueda"
  ],
  "result": [
    "resultado",
    "resultado"
  ],
  "results": [
    "resultados",
    "resultados"
  ],
  "No contacts found": [
    "Nenhum contato encontrado",
    "No se encontraron contactos"
  ],
  "Your contact list is empty": [
    "Sua lista de contatos está vazia",
    "Tu lista de contactos está vacía"
  ],
  "We couldn't find anything matching \"{query}\".": [
    "Não encontramos resultados para \"{query}\".",
    "No encontramos resultados para \"{query}\"."
  ],
  "Create your first contact to start building your personal network.": [
    "Crie seu primeiro contato para começar a montar sua rede pessoal.",
    "Crea tu primer contacto para empezar a construir tu red personal."
  ],
  "Add first contact": [
    "Adicionar primeiro contato",
    "Añadir primer contacto"
  ],
  "NEW CONNECTION": [
    "NOVA CONEXÃO",
    "NUEVA CONEXIÓN"
  ],
  "Add someone to": [
    "Adicione alguém à",
    "Añade a alguien a"
  ],
  "your network.": [
    "sua rede.",
    "tu red."
  ],
  "Save essential contact information in one organized, private and easy-to-access workspace.": [
    "Salve informações de contato em um espaço organizado, privado e de fácil acesso.",
    "Guarda información de contacto en un espacio organizado, privado y fácil de acceder."
  ],
  "Duplicate protection": [
    "Proteção contra duplicatas",
    "Protección contra duplicados"
  ],
  "Names, emails and phone numbers are checked before saving.": [
    "Nomes, e-mails e telefones são verificados antes de salvar.",
    "Los nombres, correos y teléfonos se verifican antes de guardar."
  ],
  "Smart formatting": [
    "Formatação inteligente",
    "Formato inteligente"
  ],
  "Contact details are normalized automatically while you type.": [
    "Os dados dos contatos são padronizados automaticamente enquanto você digita.",
    "Los datos de contacto se normalizan automáticamente mientras escribes."
  ],
  "Local persistence": [
    "Armazenamento local",
    "Almacenamiento local"
  ],
  "Your contacts remain available after refreshing the page.": [
    "Seus contatos continuam disponíveis após atualizar a página.",
    "Tus contactos siguen disponibles después de recargar la página."
  ],
  "Data stored locally on this device": [
    "Dados armazenados neste dispositivo",
    "Datos almacenados en este dispositivo"
  ],
  "Back to contacts": [
    "Voltar aos contatos",
    "Volver a los contactos"
  ],
  "CONTACT PROFILE": [
    "PERFIL DO CONTATO",
    "PERFIL DEL CONTACTO"
  ],
  "Create a new contact": [
    "Criar novo contato",
    "Crear un contacto"
  ],
  "Add their essential information below. We will validate and format everything before saving.": [
    "Preencha as informações abaixo. Vamos validar e formatar tudo antes de salvar.",
    "Añade la información esencial. Validaremos y formatearemos todo antes de guardar."
  ],
  "This project stores contact data locally in your browser.": [
    "Este projeto armazena os contatos localmente no navegador.",
    "Este proyecto guarda los contactos localmente en tu navegador."
  ],
  "Full name": [
    "Nome completo",
    "Nombre completo"
  ],
  "e.g. Alex Morgan": [
    "Ex.: Alex Morgan",
    "Ej.: Alex Morgan"
  ],
  "Email address": [
    "E-mail",
    "Correo electrónico"
  ],
  "Phone number": [
    "Telefone",
    "Teléfono"
  ],
  "Save contact": [
    "Salvar contato",
    "Guardar contacto"
  ],
  "Cancel": [
    "Cancelar",
    "Cancelar"
  ],
  "Enter at least 2 characters.": [
    "Informe pelo menos 2 caracteres.",
    "Introduce al menos 2 caracteres."
  ],
  "Enter a valid email address.": [
    "Informe um e-mail válido.",
    "Introduce un correo electrónico válido."
  ],
  "Enter a valid phone number.": [
    "Informe um telefone válido.",
    "Introduce un teléfono válido."
  ],
  "A contact with this name already exists.": [
    "Já existe um contato com esse nome.",
    "Ya existe un contacto con este nombre."
  ],
  "A contact with this email already exists.": [
    "Já existe um contato com esse e-mail.",
    "Ya existe un contacto con este correo."
  ],
  "A contact with this phone number already exists.": [
    "Já existe um contato com esse telefone.",
    "Ya existe un contacto con este teléfono."
  ],
  "Another contact already uses this name.": [
    "Outro contato já usa esse nome.",
    "Otro contacto ya usa este nombre."
  ],
  "Another contact already uses this email.": [
    "Outro contato já usa esse e-mail.",
    "Otro contacto ya usa este correo."
  ],
  "Another contact already uses this phone number.": [
    "Outro contato já usa esse telefone.",
    "Otro contacto ya usa este teléfono."
  ],
  "CONTACT": [
    "CONTATO",
    "CONTACTO"
  ],
  "Saved": [
    "Salvo",
    "Guardado"
  ],
  "Save changes": [
    "Salvar alterações",
    "Guardar cambios"
  ],
  "Edit contact": [
    "Editar contato",
    "Editar contacto"
  ],
  "Remove": [
    "Remover",
    "Eliminar"
  ],
  "Remove {name} from your contacts?": [
    "Remover {name} dos seus contatos?",
    "¿Eliminar a {name} de tus contactos?"
  ],
  "{name} was added to your contacts.": [
    "{name} foi adicionado aos seus contatos.",
    "{name} se añadió a tus contactos."
  ],
  "{name}'s contact details were updated.": [
    "Os dados de {name} foram atualizados.",
    "Los datos de {name} se actualizaron."
  ],
  "{name} was removed from your contacts.": [
    "{name} foi removido dos seus contatos.",
    "{name} se eliminó de tus contactos."
  ],
  "Success": [
    "Sucesso",
    "Éxito"
  ],
  "Contact removed": [
    "Contato removido",
    "Contacto eliminado"
  ],
  "Close notification": [
    "Fechar notificação",
    "Cerrar notificación"
  ]
}
type Variables = Record<string, string | number>
export function translate(language: Language, text: string, variables: Variables = {}): string {
    const entry = Object.prototype.hasOwnProperty.call(messages, text) ? messages[text] : undefined
    const translated = language === 'en-US' || !entry ? text : entry[language === 'pt-BR' ? 0 : 1]
    return translated.replace(/\{(\w+)\}/g, (match, name: string) =>
        Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : match)
}
export function readLanguage(): Language {
    try {
        const saved = localStorage.getItem(languageKey)
        if (saved === 'en-US' || saved === 'pt-BR' || saved === 'es') return saved
    } catch { /* Optional browser storage. */ }
    return 'en-US'
}
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: 'en-US', setLanguage: () => undefined })
export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(readLanguage)
    useEffect(() => {
        document.documentElement.lang = language
        try { localStorage.setItem(languageKey, language) } catch { /* Optional browser storage. */ }
    }, [language])
    return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}
export function useLanguage() {
    const { language, setLanguage } = useContext(LanguageContext)
    return { language, setLanguage, t: (text: string, variables?: Variables) => translate(language, text, variables), locale: language === 'es' ? 'es-ES' : language }
}
