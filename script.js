let taskInput = document.getElementById('taskInput');
let addBtn = document.getElementById('addBtn');
let btnText = document.querySelector('.btn-text');
let taskList = document.getElementById('taskList');
let sortBtn = document.getElementById('sortBtn');
let clearInputBtn = document.getElementById('clearInput');
let inputWrapper = document.querySelector('.input-wrapper');

let tasks = [];
let isAscending = true;
let editIndex = null;

function render() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement('li');
        li.innerHTML = "<span>" + (i + 1) + "." + tasks[i] + "</span>" +
            "<div class='task-actions'>" +
                "<img src='edit7.svg' onmouseover='this.src=\"purpleedit.svg\"' onmouseout='this.src=\"edit7.svg\"' onclick='editTask(" + i + ")'>" +
                "<img src='cancel4.svg' onmouseover='this.src=\"purplecancel.svg\"' onmouseout='this.src=\"cancel4.svg\"' onclick='deleteTask(" + i + ")'>" +
            "</div>";
        taskList.appendChild(li);
    }
}


clearInputBtn.src = "cancel4.svg";
clearInputBtn.onmouseover = function() { this.src = "purplecancel.svg"; };
clearInputBtn.onmouseout = function() { this.src = "cancel4.svg"; };
clearInputBtn.onclick = function() {
    taskInput.value = "";
};

addBtn.onclick = function() {
    if (inputWrapper.classList.contains('gizli')) {
        inputWrapper.classList.remove('gizli');
        taskInput.focus();
    } else {
        let val = taskInput.value;
        if (val != "") {
            if (editIndex != null) {
                tasks[editIndex] = val;
                editIndex = null;
                btnText.innerText = "Add";
            } else {
                tasks.push(val);
            }
            taskInput.value = "";
            render();
            inputWrapper.classList.add('gizli');
        } else {
            inputWrapper.classList.add('gizli');
        }
    }
};

function editTask(index) {
    inputWrapper.classList.remove('gizli');
    taskInput.value = tasks[index];
    taskInput.focus();
    editIndex = index;
    btnText.innerText = "Add";

    let actionDivs = document.querySelectorAll('.task-actions');
    actionDivs[index].innerHTML = 
        "<img src='add2.svg' onmouseover='this.src=\"purpleadd.svg\"' onmouseout='this.src=\"add2.svg\"' onclick='addBtn.onclick()'>" +
        "<img src='cancel4.svg' onmouseover='this.src=\"purplecancel.svg\"' onmouseout='this.src=\"cancel4.svg\"' onclick='render()'>";
}

function deleteTask(index) {
    tasks.splice(index, 1);
    render();
}

sortBtn.onmouseover = function() {
    sortBtn.style.opacity = "1";
    sortBtn.src = isAscending ? "blacksortdown.svg" : "blacksortup.svg";
};

sortBtn.onmouseout = function() {
    sortBtn.style.opacity = "0.3";
    sortBtn.src = isAscending ? "sortdown.svg" : "sortup.svg";
};

sortBtn.onclick = function() {
    if (isAscending) {
        tasks.sort();
        isAscending = false;
        sortBtn.src = "blacksortup.svg";
    } else {
        tasks.reverse();
        isAscending = true;
        sortBtn.src = "blacksortdown.svg";
    }
    render();
};

render();