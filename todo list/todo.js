function parseId() {
    let stringifyList = localStorage.getItem("userStorage");
    let parseElement = JSON.parse(stringifyList);

    if (parseElement === null) {
        return [];
    } else {
        return parseElement;
    }
}
let todoList = parseId();
let todoCount = todoList.length;
let addTodoButton = document.getElementById("addTodoButton");
let taskAdd = document.getElementById("MyTasks");

function onStatusChange(checkBoxId, labelElementId, todoId) {
    let checkBoXElementChange = document.getElementById(checkBoxId);
    let labelElementChange = document.getElementById(labelElementId);

    labelElementChange.classList.toggle("checked");
    let index = todoList.findIndex(function(eachItem) {
        let eachId = "todo" + eachItem.uniqueId;
        if (eachId === todoId) {
            return true;
        } else {
            return false;
        }
    });
    let todoObject = todoList[index];
    if (todoObject.isChecked === true) {
        labelElementChange.classList.remove("checked");
        todoObject.isChecked = false;
    } else {
        todoObject.isChecked = true;
        labelElementChange.classList.add("checked");


    }


}

function onDeleteTodo(todoId) {
    let deleteElementChange = document.getElementById(todoId);
    taskAdd.removeChild(deleteElementChange);
    let deleteTodoId = todoList.findIndex(function(eachItem) {
        let deleteTheElement = "todo" + eachItem.uniqueId;
        if (deleteTheElement === todoId) {
            return true;
        } else {
            return false;
        }
    });
    let todoSplice = todoList.splice(deleteTodoId, 1);
}



function addTodoList(todo) {
    let todoId = "todo" + todo.uniqueId;
    let checkBoxId = "checkBox" + todo.uniqueId;
    let labelElementId = "labelElement" + todo.uniqueId;


    let listElement = document.createElement("li");
    listElement.classList.add("d-flex", "flex-row");
    listElement.id = todoId;
    taskAdd.appendChild(listElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkBoxId;
    inputElement.classList.add("input-element");
    inputElement.checked = todo.isChecked;
    inputElement.onclick = function() {
        onStatusChange(checkBoxId, labelElementId, todoId);
    }
    listElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    listElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkBoxId);
    labelElement.textContent = todo.name;
    labelElement.id = labelElementId;
    if (todo.isChecked === true) {
        labelElement.classList.add("checked");
    }
    labelElement.classList.add("label-element");
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteElement = document.createElement("i");
    deleteElement.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteElement.onclick = function() {
        onDeleteTodo(todoId);
    }
    deleteIconContainer.appendChild(deleteElement);
}

for (let todo of todoList) {
    addTodoList(todo);
}

function addTodoElement() {
    let userInputContainer = document.getElementById("userInput");
    let userInputValue = userInputContainer.value;

    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }
    todoCount = todoCount + 1;
    let newTodo = {
        name: userInputValue,
        uniqueId: todoCount,
        isChecked: false
    };
    todoList.push(newTodo);
    addTodoList(newTodo);
    userInputContainer.value = "";
}
addTodoButton.onclick = function() {
    addTodoElement();
}
let saveButton = document.getElementById("saveButton");
saveButton.onclick = function() {
    localStorage.setItem("userStorage", JSON.stringify(todoList));
}