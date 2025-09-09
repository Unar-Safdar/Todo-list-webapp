// const input = document.getElementById('input');
const output = document.getElementById('taskList');

function addTask() {
    const input = document.getElementById('taskInput');
    if(input.value.trim() === ''){
        alert("You must write something!");
        return
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = input.value;
        output.appendChild(li);
        let editBtn = document.createElement('button');
        editBtn.className = 'editBtn';
        editBtn.innerHTML = 'Edit';
        editBtn.onclick = function() {
            let newTask = prompt("Edit your task:", li.innerContent);
            if (newTask !== null && newTask.trim() !== '') {
                li.innerHTML = newTask;
                li.appendChild(editBtn);
                li.appendChild(deleteBtn);
            }
        };
        li.appendChild(editBtn);
        let deleteBtn = document.createElement('button');
        deleteBtn.className = 'deleteBtn';
        deleteBtn.innerHTML = 'Delete';
        deleteBtn.onclick = function() {
            output.removeChild(li);
        };
        li.appendChild(deleteBtn);
        input.value = '';


        
          }
}
