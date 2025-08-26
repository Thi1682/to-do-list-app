const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");


function addList(){
    if(inputBox.value === ''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        console.log("1")
        li.innerHTML = inputBox.value;
        console.log("2")
        listContainer.appendChild(li);
        console.log("3")

        let span = document.createElement("span");
        li.appendChild(span)
        span.innerHTML = "\u00d7"

    }
    inputBox.value = "";
    saveData();
}
listContainer.addEventListener('click', function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("done");
        saveData();
    }
   else if(e.target.tagName === "SPAN"){
    console.log("4")
    e.target.parentElement.remove();
    saveData();
   }
   
}, false)

    // console.log(inputBox.value);
function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}
function showData(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showData();