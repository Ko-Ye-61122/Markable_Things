const items = ["candles", "decorations", "chocolate"];

const checklist = document.getElementById("checklist");
const input = document.getElementById("input");
const btnAdd = document.getElementById("btnAdd");
const btnDel = document.getElementById("btnDel");

function renderList() {
items.forEach(item => {
    checklist.innerHTML+=`<div class='checklist-item'>
    <input type="checkbox" id=${item} name=${item} value=${item}>
    <label class="strikethrough" for=${item}>${item}</label></div>`
    });
}

renderList();

function changeList() {
    checklist.innerHTML =  "<h1>Christmas Shopping List</h1>";
    input.value = "";
    renderList();
}

btnAdd.addEventListener("click",function() {
/*
Challenge:
1. Add an if else to the event listener's function.
2. Only add an item to the shoppingList array if it 
   is not already in the shoppingList array.
3. If an item is a duplicate, clear the input field 
   and log out "no duplicates".
*/
    if (items.includes(input.value.toLowerCase())) {
        input.value = "";
        console.log("no duplicates");
    } else {
        items.push(input.value.toLowerCase());
        changeList();
    }
    // items.push(input.value.toLowerCase());
    // changeList();
})

btnDel.addEventListener("click", function(){
    let checkedItem = document.querySelectorAll("input[type=checkbox]:checked");
    for (let checked of checkedItem){
        let index = items.indexOf(checked.value);
        items.splice(index, 1);
    }
    changeList();
})