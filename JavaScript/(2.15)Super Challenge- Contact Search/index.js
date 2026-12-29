import { contactsArr } from './contactsData.js'

const patternSearchInput = document.getElementById('pattern-search-input')
const patternSearchForm = document.getElementById('pattern-search-form')
const contactDisplay = document.getElementById('contact-display')

function renderContact(contactObj) {
    const contactCard = document.createElement('aside')
    contactCard.classList.add('contact-card')

    const name = document.createElement('p')
    name.textContent = contactObj.name

    const email = document.createElement('p')
    email.textContent = contactObj.email

    const phone = document.createElement('p')
    phone.textContent = contactObj.phone

    contactCard.append(name, email, phone)
    contactDisplay.append(contactCard)
}

function searchContacts() {
    const searchTerm = patternSearchInput.value.trim().toLowerCase()
    contactDisplay.replaceChildren()

    const matches = searchTerm
        ? contactsArr.filter(contact =>
            contact.name.toLowerCase().includes(searchTerm)
        )
        : []

    if (matches.length === 0) {
        const message = document.createElement('p')
        message.classList.add('empty-state')
        message.textContent = searchTerm
            ? 'No matching contacts found.'
            : 'Enter a name to search.'
        contactDisplay.append(message)
        return
    }

    matches.forEach(renderContact)
}

patternSearchForm.addEventListener('submit', event => {
    event.preventDefault()
    searchContacts()
})