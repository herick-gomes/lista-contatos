describe('Contact Manager', () => {
    const storageKey = 'contact-manager:contacts'

    const resetContacts = () => {
        cy.visit('/', {
            onBeforeLoad(window) {
                window.localStorage.setItem(storageKey, '[]')
                window.localStorage.removeItem('contact-manager:language')
            }
        })
    }

    const addContact = (
        name: string,
        email: string,
        phone: string
    ) => {
        cy.contains('button', 'Add new contact').click()

        cy.url().should('include', '/novo')

        cy.get('#name').type(name)
        cy.get('#email').type(email)
        cy.get('#phone').type(phone)

        cy.contains('button', 'Save contact').click()

        cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
    }

    beforeEach(() => {
        resetContacts()
    })

    it('loads the contact manager successfully', () => {
        cy.contains('Contact Manager').should('be.visible')
        cy.contains('People').should('be.visible')
        cy.contains('Your contact list is empty').should('be.visible')
        cy.contains('saved contacts').should('be.visible')
        cy.contains('0 results').should('be.visible')
    })

    it('creates and persists a new contact', () => {
        addContact(
            'Alex Morgan',
            'Alex.Morgan@Example.com',
            '21987654321'
        )

        cy.contains('Alex Morgan').should('be.visible')
        cy.contains('alex.morgan@example.com').should('be.visible')
        cy.contains('(21) 98765-4321').should('be.visible')

        cy.window().then((window) => {
            const storedContacts = JSON.parse(
                window.localStorage.getItem(storageKey) || '[]'
            )

            expect(storedContacts).to.have.length(1)
            expect(storedContacts[0].nome).to.equal('Alex Morgan')
            expect(storedContacts[0].email).to.equal(
                'alex.morgan@example.com'
            )
            expect(storedContacts[0].telefone).to.equal(
                '(21) 98765-4321'
            )
        })

        cy.reload()

        cy.contains('Alex Morgan').should('be.visible')
    })

    it('validates invalid contact data', () => {
        cy.contains('button', 'Add new contact').click()

        cy.get('#name').type('A')
        cy.get('#email').type('invalid-email')
        cy.get('#phone').type('123')

        cy.contains('button', 'Save contact').click()

        cy.contains('Enter at least 2 characters.').should('be.visible')
        cy.contains('Enter a valid email address.').should('be.visible')
        cy.contains('Enter a valid phone number.').should('be.visible')

        cy.url().should('include', '/novo')
    })

    it('searches contacts by name', () => {
        addContact(
            'Alex Morgan',
            'alex@example.com',
            '21987654321'
        )

        cy.contains('button', 'Add new contact').click()

        cy.get('#name').type('Taylor Reed')
        cy.get('#email').type('taylor@example.com')
        cy.get('#phone').type('11912345678')

        cy.contains('button', 'Save contact').click()

        cy.get('[aria-label="Search contacts"]').type('Taylor')

        cy.contains('Taylor Reed').should('be.visible')
        cy.contains('Alex Morgan').should('not.exist')
        cy.contains('1 result').should('be.visible')

        cy.get('[aria-label="Clear search"]').click()

        cy.contains('Alex Morgan').should('be.visible')
        cy.contains('Taylor Reed').should('be.visible')
        cy.contains('2 results').should('be.visible')
    })

    it('edits an existing contact', () => {
        addContact(
            'Alex Morgan',
            'alex@example.com',
            '21987654321'
        )

        cy.contains('button', 'Edit contact').click()

        cy.get('input[type="text"]')
            .clear()
            .type('Alex Johnson')

        cy.get('input[type="email"]')
            .clear()
            .type('alex.johnson@example.com')

        cy.get('input[type="tel"]')
            .clear()
            .type('21999998888')

        cy.contains('button', 'Save changes').click()

        cy.contains('Alex Johnson').should('be.visible')
        cy.contains('alex.johnson@example.com').should('be.visible')
        cy.contains('(21) 99999-8888').should('be.visible')

        cy.contains('Alex Morgan').should('not.exist')
    })

    it('removes an existing contact', () => {
        addContact(
            'Alex Morgan',
            'alex@example.com',
            '21987654321'
        )

        cy.on('window:confirm', (message) => {
            expect(message).to.equal(
                'Remove Alex Morgan from your contacts?'
            )

            return true
        })

        cy.contains('button', 'Remove').click()

        cy.contains('Alex Morgan').should('not.exist')
        cy.contains('Your contact list is empty').should('be.visible')

        cy.window().then((window) => {
            const storedContacts = JSON.parse(
                window.localStorage.getItem(storageKey) || '[]'
            )

            expect(storedContacts).to.have.length(0)
        })
    })
})

describe('Contact Manager language selection', () => {
    it('persists PT-BR and ES, translates validation and preserves form data', () => {
        cy.visit('/', { onBeforeLoad(win) {
            win.localStorage.setItem('contact-manager:contacts', '[]')
            win.localStorage.removeItem('contact-manager:language')
        } })
        cy.contains('Your contact list is empty').should('be.visible')
        cy.get('[aria-label="Language / Idioma"]').select('pt-BR')
        cy.contains('Sua lista de contatos está vazia').should('be.visible')
        cy.contains('button', 'Adicionar contato').click()
        cy.get('#name').type('Alex Morgan')
        cy.get('[aria-label="Language / Idioma"]').select('es')
        cy.get('#name').should('have.value', 'Alex Morgan')
        cy.contains('button', 'Guardar contacto').click()
        cy.contains('Introduce un correo electrónico válido.').should('be.visible')
        cy.reload()
        cy.get('[aria-label="Language / Idioma"]').should('have.value', 'es')
        cy.contains('Crear un contacto').should('be.visible')
        cy.get('[aria-label="Language / Idioma"]').select('en-US')
        cy.contains('Create a new contact').should('be.visible')
        cy.viewport(390, 844)
        cy.document().then(doc => expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth + 1))
    })
})

describe('Portfolio polish', () => {
    const key = 'contact-manager:contacts'
    it('recovers valid records from a malformed saved contact array', () => {
        cy.visit('/', { onBeforeLoad(win) {
            win.localStorage.setItem(key, JSON.stringify([
                null, { id: 2, nome: 'Invalid' },
                { id: 3, nome: 'Taylor Reed', email: 'taylor@example.com', telefone: '(21) 98765-4321' },
                { id: 3, nome: 'Duplicate ID', email: 'duplicate@example.com', telefone: '(11) 91234-5678' }
            ]))
            win.localStorage.removeItem('contact-manager:language')
        } })
        cy.contains('Taylor Reed').should('be.visible')
        cy.contains('Duplicate ID').should('not.exist')
        cy.contains('1 result').should('be.visible')
        cy.get('a[href="tel:+5521987654321"]').should('exist')
        cy.contains('button', 'Edit contact').click()
        cy.get('input[id="email-3"]').clear().type('invalid')
        cy.contains('button', 'Save changes').click()
        cy.get('#email-3').should('have.attr', 'aria-invalid', 'true')
        cy.contains('button', 'Cancel').click()
        cy.get('[aria-label="Search contacts"]').type('unknown9')
        cy.contains('No contacts found').should('be.visible')
    })

    it('supports direct registration navigation and prevents normalized duplicates', () => {
        cy.visit('/novo', { onBeforeLoad(win) {
            win.localStorage.setItem(key, JSON.stringify([
                { id: 1, nome: 'Alex Morgan', email: 'alex@example.com', telefone: '(21) 98765-4321' }
            ]))
            win.localStorage.removeItem('contact-manager:language')
        } })
        cy.contains('Create a new contact').should('be.visible')
        cy.get('#name').type('alex  morgan')
        cy.get('#email').type('ALEX@example.com')
        cy.get('#phone').type('21987654321')
        cy.contains('button', 'Save contact').click()
        cy.contains('A contact with this name already exists.').should('be.visible')
        cy.contains('A contact with this email already exists.').should('be.visible')
        cy.contains('A contact with this phone number already exists.').should('be.visible')
        cy.reload()
        cy.contains('Create a new contact').should('be.visible')
    })

    it('fits dashboard and form across languages on small screens', () => {
        cy.visit('/', { onBeforeLoad(win) {
            win.localStorage.removeItem(key)
            win.localStorage.removeItem('contact-manager:language')
        } })
        cy.contains('alex@example.com').should('be.visible')
        for (const lang of ['en-US', 'pt-BR', 'es']) {
            cy.get('[aria-label="Language / Idioma"]').select(lang)
            for (const width of [320, 390, 768, 1440]) {
                cy.viewport(width, 900)
                cy.document().then(doc => expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth + 1))
            }
        }
        cy.visit('/novo')
        for (const lang of ['en-US', 'pt-BR', 'es']) {
            cy.get('[aria-label="Language / Idioma"]').select(lang)
            cy.viewport(320, 844)
            cy.document().then(doc => expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth + 1))
        }
    })
})
