import "./style.css";

interface Todo {
  title: string;
  isCompleted: boolean;
  readonly id: string;
}
let todos: Todo[] = [];

const todoContainer = document.getElementById(
  "todoContainer"
) as HTMLDivElement;

const myForm = document.getElementById("myForm") as HTMLFormElement;

const todoInput = document.getElementsByName("title")[0] as HTMLInputElement;

const submitHandler = (e: SubmitEvent) => {
  e.preventDefault();
  const todo: Todo = {
    title: todoInput.value,
    isCompleted: false,
    id: String(Math.random() * 1000),
  };
  todos.push(todo);
  todoInput.value=''
  renderingFunc();
};

const renderingFunc = () => {
  todos.forEach((items) => {
    generateTodoDiv(items.title, items.isCompleted, items.id);
  });
  todos=[]
};
 
const generateTodoDiv =(
  title: string,
  isCompleted: boolean,
  id: string
) => {
  const todo: HTMLDivElement = document.createElement("div");
  todo.className = "todoDiv";
  const checkBox: HTMLInputElement = document.createElement("input");
  checkBox.setAttribute("type", "checkbox");
  checkBox.checked = isCompleted;
  });
  const para: HTMLParagraphElement = document.createElement("p");
  para.innerText = title;
  todo.append(checkBox, para);
  console.log(todo);
  todoContainer.appendChild(todo);
};


myForm.onsubmit = submitHandler;
