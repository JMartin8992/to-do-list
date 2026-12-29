let formInput = document.getElementById("formInput");
let todoForm = document.getElementById("todo-form");
let addBtn = document.getElementById("addBtn");
let todoList = document.getElementById("todo-list");
// label.textContent = "" i think this will require storing maybe

todoForm.addEventListener("submit", function(event){
    event.preventDefault();
    //  addBtn.click();
    let list = document.createElement("li");
    let userInput = formInput.value.trim();

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
   // const label = document.createElement("label");
//    label.htmlFor = "listCheckbox";

//   console.log(userInput);

    if(userInput !== ""){
            list.textContent = userInput;
            todoList.appendChild(list);
            list.classList.add("listClass");
            formInput.value = "";
            list.prepend(checkBox);
    }

    checkBox.addEventListener("change", function(event){
        console.log(event.target.checked);
        if(event.target.checked){
            list.style.textDecoration = "line-through";
        }
        else {
            list.style.textDecoration = "none";
        }
    });


    list.addEventListener("click", function(event){
        console.log(event.target);
        if(event.target === list) {
            list.remove();
        }
          //list.style.textDecoration = "line-through"; // will work on this here
    });
});


