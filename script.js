//conecting html elements with js
const taskNameInputEl = document.getElementById("task-name-input-el");
const taskDescriptionTextareaEl = document.getElementById("task-description-textarea-el");
const addTaskBtn = document.getElementById("add-task-btn");
const taskCont = document.getElementById("task-cont");
const formCont = document.getElementById("form-cont");
const showFormBtn = document.getElementById("show-form-btn");
const subtitle = document.querySelector(".subtitle");
const timeUnit = document.getElementById("time-unit");
const timeQuantity = document.getElementById("time-quantity");
const incrementBtn = document.querySelector(".increment");
const decrementBtn = document.querySelector(".decrement");
const customize = document.getElementById("customize");
const taskUpdateCont = document.getElementById("task-update-cont");
 const message = document.getElementById("message");


 
//back to homepage function that means showing the proceed btn and the subtitle text if it is hidden
  function backToHomePage (){
    const subtitleCheckOfHidden = subtitle.classList.contains("d-none");
    const showFormCheckOfHidden = showFormBtn.classList.contains("d-none");
    if(showFormCheckOfHidden){
      showFormBtn.classList.remove("d-none");
    }
    if(subtitleCheckOfHidden){
      subtitle.classList.remove("d-none");
    }
  }

  // function to do something if the taskInstance.taskArray.length is zero.
  function taskArrayLengthZero(update){
    message.classList.remove("d-none");
    message.textContent = "You didn't add a task so far, so you can't customize! Please first add tasks so that you can do it."
    if(!update){
    taskUpdateCont.classList.add("d-none");
  }
    setTimeout(() =>{
      message.classList.add("d-none");
      backToHomePage();
    }, 8000);
  }

//function for customize tasks like updating, deleting, etc.
function renderUpdatedTable (){
  const showFormBtnCheckOfHidden = showFormBtn.classList.contains("d-none");
  if(!showFormBtnCheckOfHidden){
      showFormBtn.classList.add("d-none");
    } 
  const tbodyUpdateCont = document.getElementById("tbody-update-task");
  const updateTaskCheckOfHidden = taskUpdateCont.classList.contains("d-none");
  if(taskInstance.taskArray.length === 0){
    taskArrayLengthZero(updateTaskCheckOfHidden);
  } else{
    tbodyUpdateCont.innerHTML = "";
    if(updateTaskCheckOfHidden){
    taskUpdateCont.classList.remove("d-none");
  }
    taskInstance.taskArray.forEach(({id, title, completed, addedDate}) =>{
      let completedTD;
      if(!completed){
        completedTD = `<td class="text-danger yes-or-no no" data-id="${id}">No?</td>`
      }else{
        completedTD= `<td class="text-success yes-or-no yes" data-id="${id}">Yes</td>`
      }
      const age = sinceTimeAdded(addedDate);
    tbodyUpdateCont.innerHTML += `
    <tr id="update-tr-${id}">
          <td>${id}</td>
          <td>${title}</td>
          <td>${age}</td>
          <td data-id="${id}" class="delete text-danger">Delete?</td>
          ${completedTD}
          <td data-id="${id}" class="update text-warning">Update?</td>
        </tr>
  `
  })
  }
}

//boolean variables for the purpose of displaying or hiding of taskCont and taskForm containers
let isShowingForm = false;
let isShowingTask = false;


// function aims to showing the hidden form container and hiding the proceed Button
function showForm(){
  const showFormBtnCheckOfHidden = showFormBtn.classList.contains("d-none");
  if(!isShowingForm && !showFormBtnCheckOfHidden){
    formCont.classList.remove("d-none");
    isShowingForm = true;
    showFormBtn.classList.add("d-none");
    subtitle.classList.add("d-none");
  }
}

//increase and decrease functions for max duration for a task
function increment(){
  let unit = timeUnit.textContent;
  let quantity = Number(timeQuantity.textContent);
  if(unit === "minute(s)"){
    if(quantity < 10){
      quantity++;
      decrementBtn.classList.remove("disabled-btn");
    }
    else if(quantity < 50){
       quantity += 10;
    }else{
      quantity = 1;
      unit = "hour(s)"
    }
    timeQuantity.textContent = quantity;
    timeUnit.textContent = unit;
  }
  else if(unit === "hour(s)"){
    quantity++;
    timeQuantity.textContent = quantity;
  }
}

function decrement(){
  let unit = timeUnit.textContent;
  let quantity = Number(timeQuantity.textContent);
  if(unit === "hour(s)"){
    if(quantity > 1){
      quantity--;
    }else{
      quantity = 50;
      unit = "minute(s)";
    }
    timeQuantity.textContent = quantity;
    timeUnit.textContent = unit;
  }else if(unit === "minute(s)"){
    if(quantity > 10){
      quantity -= 10;
    }else if(quantity > 1){
    quantity -= 1;
  }else{
    decrementBtn.classList.add("disabled-btn");
  } 
    timeQuantity.textContent = quantity;
  }
}


//since time added functions
function sinceTimeAdded(taskAddedDateValue){
  const addedDate = new Date(taskAddedDateValue);
  const now = new Date();
  const different = now - addedDate;
  const inSecond = different / 1000;
  const inMinute = inSecond / 60;
  const inHour = inMinute / 60;
  const inDay = inHour / 24;
  
  if(inSecond < 60){
    return `${Math.floor(inSecond)} sec ago`;
  }else if(inMinute < 60){
    return `${Math.floor(inMinute)} min ago`;
  }else if(inHour < 24){
    return `${Math.floor(inHour)} hour(s) ago`;
  } else{
    return `${Math.floor(inDay)} day(s) ago`;
  }
}

// using Class here
class Task{
  constructor(){
    this.taskArray = [];
    this.no = 1;
  }
  getDuration(){}
  addToTask(){
    const postedDate = new Date();
    //values of different input types and duration for task to finish
const taskNameValue = taskNameInputEl.value;
const taskDescriptionValue = taskDescriptionTextareaEl.value;
const selectedOptionValue = document.querySelector('#option-cont input[name="priority"]:checked').value;
const duration = `${timeQuantity.textContent} ${timeUnit.textContent}`;

//some properties that are used for task array object
    this.taskArray.push({
      title: taskNameValue,
      addedDate: postedDate,
      description: taskDescriptionValue,
      priority: selectedOptionValue,
      duration: duration,
      id: this.no,
      completed: false
    });
    this.no++;
  }
}
const taskInstance = new Task();
function  renderTds(){
    
    const tBodyMainTask = document.getElementById("tbody-main-task");
    tBodyMainTask.innerHTML = "";
    taskInstance.taskArray.forEach((obj) =>{
      const age = sinceTimeAdded(obj.addedDate);

      //store the priority td element in priorityTD variable to make the text color different
      let priorityTD;
       if(obj.priority === "high"){
        priorityTD =  `<td class="text-danger">High</td>`
      }else if(obj.priority === "medium"){
        priorityTD = `<td class="text-warning">Medium</td>`
      }else{
        priorityTD = `<td class="text-success">Low</td>`
      }

      // store td element in differet color and the text of yes or no
      let completedTD;
      if(!obj.completed){
        completedTD = `<td class="text-danger">No</td>`
      }else{
        completedTD = `<td class="text-success">Yes</td>`
      }
      
       tBodyMainTask.innerHTML += `<tr id="main-tr-${obj.id}">
          <td>${obj.id}</td>
          <td>${obj.title}</td>
          <td class="d-none d-lg-table-cell">${obj.description}</td>
          ${priorityTD}
          <td class="d-none d-lg-table-cell">${obj.duration}</td>
          ${completedTD}
          <td class="d-none d-md-table-cell">${obj.addedDate}</td>
          <td class="d-none d-md-table-cell">${age}</td>
        </tr>`
    });
   
  }
//refresh the since time added in the table every 2 seconds
setInterval(() => {
  renderTds();
}, 2000); 

//showing the hidden task container
function showTask (){
  if(!isShowingTask){
    taskCont.classList.remove("d-none");
    isShowingTask = true;
  }
}

//a function that hide task-cont, procced btn and form cont when costomize btn is clicked
function hideFormTaskCont (){
  const showFormBtnCheckOfHidden = showFormBtn.classList.contains("d-none");
  const subtitleCheckOfHidden = subtitle.classList.contains("d-none");
  if(showFormBtnCheckOfHidden){
    showFormBtn.classList.add("d-none");
  }
  if(isShowingTask){
    taskCont.classList.add("d-none");
    isShowingTask = false;
  }
  if(isShowingForm){
    formCont.classList.add("d-none");
    isShowingForm = false;
  }
  
  if(!subtitleCheckOfHidden){
    subtitle.classList.add("d-none");
  }
}

//eventListener for proceed btn aims to show the form and hide itself
showFormBtn.addEventListener("click", showForm);

//eventListener for addTakBtn 
addTaskBtn.addEventListener("click", () => {
  showTask();
  taskInstance.addToTask();
  renderTds();
});
 //addEvenetListener for increment and decrement btns
  incrementBtn.addEventListener("click", increment);
  decrementBtn.addEventListener("click", decrement);

  //add event listener for costomize btn aims to update, delete and others purpose

  customize.addEventListener("click", () =>{
    hideFormTaskCont ();
    renderUpdatedTable ();
  });

  // a function used to delete the spesfic task from the dom.
  function deleteTaskFromDom(id){
    const trEl = document.getElementById(`update-tr-${id}`);
    trEl.remove();
  }

  //a function used to delete the task info from the array list
  function deleteTaskFromArray(id){
    const index = taskInstance.taskArray.findIndex((obj) => obj.id === id);
    if(index !== -1){
      taskInstance.taskArray.splice(index, 1);
    }
  }

  //a function to turn the completion from no to yes.
  function completionNoSoFar(id){
    const task = taskInstance.taskArray.find((obj) => obj.id === id);
    task.completed =true;
    renderUpdatedTable();
  }

  //a function used to turn the completion from yes to no;
  function completionYesSoFar(id){
    const task = taskInstance.taskArray.find((obj) => obj.id === id);
    task.completed = false;
    renderUpdatedTable();
  }

  //a function used to update the targeted task.
  function updateTaskFun(id){
    const task = taskInstance.taskArray.find(obj => obj.id === id);
    if(!isShowingForm && task){
      taskUpdateCont.classList.add("d-none");
      formCont.classList.remove("d-none");
      isShowingForm = true;
      taskNameInputEl.value = task.title;
      taskDescriptionTextareaEl.value = task.description;
      document.querySelector(`#option-cont input[name="priority"][value = ${task.priority}]`).checked = true;
      const[quantity, unit] = task.duration.split(" ");
      timeQuantity.textContent = quantity;
      timeUnit.textContent = unit;
      addTaskBtn.textContent = "Update the task";
    }
  }

  document.addEventListener("click", (e) =>{
    if(e.target.classList.contains("delete")){
      const id = Number(e.target.dataset.id);
      const confirmation = confirm("Do you want to delete your task?" );
      const updateTaskCheckOfHidden = taskUpdateCont.classList.contains("d-none");
      if(confirmation){
      deleteTaskFromDom(id);
      deleteTaskFromArray(id);
        if(taskInstance.taskArray.length === 0){
          taskArrayLengthZero(updateTaskCheckOfHidden);
        }
      }
    }

    if(e.target.classList.contains("no")){
      const id = Number(e.target.dataset.id);
      const conf = confirm("Are you sure that you have completed this task?");
      if(conf){
        completionNoSoFar(id);
      }
    }

    if(e.target.classList.contains("yes")){
      const id = Number(e.target.dataset.id);
      const conf = confirm("Are you sure that you want to change the completion from yes to no?");
      if(conf){
        completionYesSoFar(id);
      }
    }

    if(e.target.classList.contains("update")){
      const id = Number(e.target.dataset.id);
      const confi = confirm("Do you want to update this task?");
      if(confi){
        updateTaskFun(id);
      }
    }
  });