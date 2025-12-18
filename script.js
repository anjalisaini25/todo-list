let todolist=[{ item:' egg', dueDate:'17/11/2025'} ,
    { item: 'tution' , dueDate: '17/11/2025'}];
displayItems();

function addTodo(){
    let inputElement = document.querySelector('#todo-input');
    let dateElement =document.querySelector('#todo-date');

    let todoItem= inputElement.value;
    let tododate=dateElement.value;
  todolist.push({ item:todoItem , dueDate:tododate});
  inputElement.value = '';
  dateElement.value= '';

  displayItems();
}

function displayItems(){
    let containerElement = document.querySelector('.todo-container');
let newHtml= '';


    
for( let i = 0; i < todolist.length; i++){
 
    let {item, dueDate}= todolist[i];
    newHtml +=`
    <span>${ item}</span>
    <spam>${dueDate}</spam>
    <button class="btn-delete" onclick = "todolist.splice(${i},1);displayItems();"> Delete</button>
    
    `;
}
containerElement.innerHTML= newHtml;
}
