let array = [];
const input = document.querySelector('.input-el');
const saveinputbtn = document.querySelector('.inputsave');
const ulel = document.querySelector('.ul-el');
const deletebtn = document.querySelector('.delbtn');
const savetab = document.querySelector('.savetab');

const arraystorage = JSON.parse(localStorage.getItem("array"))

if(arraystorage){
    array = arraystorage;
    savetext(array)
}


savetab.addEventListener('click', () => {
    chrome.tabs.query({active : true, currentWindow: true}, function(tabs){
        array.push(tabs[0].url)
        localStorage.setItem("array",JSON.stringify(array))
        savetext(array)
    })
})



function savetext(ara){
    let listitem = ""
    for (let index = 0; index < ara.length; index++) {
        listitem += `<li>
        <a target="_blank" href='${ara[index]}'>${ara[index]}</a>
        </li>`
        ulel.innerHTML = listitem
    }
}


deletebtn.addEventListener("dblclick", () => {
    localStorage.clear()
    array = []
    savetext(array)
})


saveinputbtn.addEventListener('click', function(){
    array.push(input.value)
    input.value = ""
    localStorage.setItem("array",JSON.stringify(array))
    savetext(array)
})





