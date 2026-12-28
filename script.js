let formInput = document.getElementById("formInput");
let todoForm = document.getElementById("todo-form");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todo-list");

todoForm.addEventListener("submit", function(event){
    event.preventDefault();
    //  addBtn.click();
    let list = document.createElement("li");
    let userInput = formInput.value.trim();
 //   console.log(userInput);
        
    if(userInput !== ""){
        list.textContent = userInput;
        todoList.appendChild(list);
        list.classList.add("listClass");
        formInput.value = "";
    }
        list.addEventListener("click", function(){
        list.remove();
    });
});


