{
  /* <li class="task">
  <input type="checkbox" />
  <span>ewfwe</span>
  <button>x</button>
</li> */
}
// classlist - свойство для работы с классами элемента
// appendChild - метод для добавления дочернего элемента
// add - метод для добавления класса
//remove - метод для удаления класса


const inputCrearteElement = document.querySelector('#todo-input');
const btnCreateElement = document.querySelector('#todo-form button');
const todoList = document.querySelector('#todo-list');

const createElement = (event) => {
  event.preventDefault();
  const task = document.createElement('li');
  task.classList.add('task');
  todoList.appendChild(task);


  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  task.appendChild(checkbox);
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      task.classList.add('completed');
      alert("Задача " + inputCrearteElement.value + " успешно выполнена!");
    } else {
      task.classList.remove('completed');
    }
  });

  const span = document.createElement('span');
  span.innerText = inputCrearteElement.value;
  task.appendChild(span);

  const btnDelete = document.createElement('button');
  btnDelete.innerText = 'x';
  task.appendChild(btnDelete);
  btnDelete.addEventListener('click', () => {
    todoList.removeChild(task);
  });

  inputCrearteElement.value = '';

};


btnCreateElement.addEventListener('click', createElement);

