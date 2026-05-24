const cl=console.log;

const todoForm=document.getElementById('todoForm');
const todoItemContol=document.getElementById('todoItem');
const todoList=document.getElementById('todoList');
const updateBtn=document.getElementById('updateBtn');
const addBtn=document.getElementById('addBtn');

let todoArr=[]

if(localStorage.getItem('todoArr')){
    todoArr=JSON.parse(localStorage.getItem('todoArr'))
}

function snackBar(msg){
    Swal.fire({
        title:msg,
        icon:'success',
        timer:3000
    })
}
function templating(arr){
    let result='';
    arr.forEach(t => {
        result +=` <li class="list-group-item d-flex justify-content-between" id="${t.todoId}">
                                <strong>${t.todoItem}</strong>
                            
                            <div>
                                <i class="fa-solid fa-pen-to-square fa-2x text-primary" onclick="onEdit(this)"></i>
                                <i class="fa-solid fa-trash-can fa-2x text-danger" onclick="onRemove(this)"></i>
                            </div>
                            </li>`
    });
    todoList.innerHTML=result
}
templating(todoArr)
function toSubmitTodo(eve){
    eve.preventDefault();
    if(todoItemContol.value.trim().length>0){
        let NEW_TODO_ITEM={
            todoItem:todoItemContol.value ,
            todoId:Date.now().toString()
        }
        todoArr.push(NEW_TODO_ITEM)
        localStorage.setItem('todoArr',JSON.stringify(todoArr))

        let li=document.createElement('li');
        li.className='list-group-item d-flex justify-content-between';
        li.id=NEW_TODO_ITEM.todoId
        li.innerHTML=` <strong>${NEW_TODO_ITEM.todoItem}</strong>
                            
                            <div>
                                <i class="fa-solid fa-pen-to-square fa-2x text-primary" onclick="onEdit(this)"></i>
                                <i class="fa-solid fa-trash-can fa-2x text-danger" onclick="onRemove(this)"></i>
                            </div>`
        todoList.append(li);
        todoForm.reset()
        snackBar(`The New Todo Item ${NEW_TODO_ITEM.todoItem} added Successfully!!`)
    }
}

function onEdit(eve){
    let EDIT_ID=eve.closest('li').id
    localStorage.setItem('EDIT_ID',JSON.stringify(EDIT_ID))
    let EDIT_OBJ=todoArr.find(t=>t.todoId===EDIT_ID)

    todoItemContol.value=EDIT_OBJ.todoItem;

    addBtn.classList.add('d-none')
    updateBtn.classList.remove('d-none')

}

function onUpdateTodo(){
    let UPDATE_ID=JSON.parse(localStorage.getItem('EDIT_ID'))

    let UPDATED_OBJ={
        todoItem:todoItemContol.value,
        todoId:UPDATE_ID
    }
     let  GET_INDEX=todoArr.findIndex(t=>t.todoId===UPDATE_ID);
     todoArr[GET_INDEX]=UPDATED_OBJ;
     localStorage.setItem('todoArr',JSON.stringify(todoArr))

     let li=document.getElementById(UPDATE_ID).firstElementChild
     li.innerText=UPDATED_OBJ.todoItem

     todoForm.reset()
    addBtn.classList.remove('d-none')
    updateBtn.classList.add('d-none')
    snackBar(`The Updated Todo Item ${UPDATED_OBJ.todoItem} added Successfully!!`)

}

function onRemove(eve){
    Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    let DELETE_ID=eve.closest('li').id
    let GET_INDEX=todoArr.findIndex(t=>t.todoId===DELETE_ID);
    todoArr.splice(GET_INDEX,1)
    localStorage.setItem('todoArr',JSON.stringify('todoArr'))
    eve.closest('li').remove()
    Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
  }
  
});
}




todoForm.addEventListener('submit',toSubmitTodo)
updateBtn.addEventListener('click',onUpdateTodo)