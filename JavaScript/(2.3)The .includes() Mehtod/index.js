// const emojis = ['🎄', '🎁', '🎅']
// console.log(emojis.includes('🎄')) // true

const addItemBtn = document.getElementById('btnAdd')
const itemInput = document.getElementById('input')
const list = document.getElementById('checklist')

const shoppingList = []

addItemBtn.addEventListener('click', function(){
/*
Challenge:
1. Add an if else to the event listener's function.
2. Only add an item to the shoppingList array if it 
   is not already in the shoppingList array.
3. If an item is a duplicate, clear the input field 
   and log out "no duplicates".
*/
    shoppingList.push(itemInput.value)
    render()
    itemInput.value = ''
})

function render() {
    let html = ''
    for (let item of shoppingList) {
        html += '<li class="list-item">${item}</li>'
    }
    list.innerHTML = html
}

render()