import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'

let todos = []

loadTodos()
renderDate()
renderTodos()

function renderTodos() {
  let HTML = ''

  todos.sort((a,b) => {
    if(a.done !== b.done){
      return a.done - b.done
    } 
    return b.importancy - a.importancy 
  })

  // todos.sort((a, b) => a.importancy - b.importancy)
  
  todos.forEach((todo, index) => {
    const checkClass = todo.done ? 'button-checked-button' : ''
    const textClass = todo.done ? 'button-checked-text' : ''
    const checkMark = todo.done ? '&#10004;' : ''
    const checkImportancy = () => {
      if(todo.done === true){
        return '⚪'
      } else if(todo.importancy === '2'){
        return '🟡'
    }else if(todo.importancy === '1'){return '🟢'}
    else{return '🔴'}}

    const importancyColour = checkImportancy()

    const todoHTML = `
    <div class="todo">
      <div class="left-section">
        <button class="todo-check-button js-todo-check-button ${checkClass}" data-index="${index}">${checkMark}</button>
        <p class="js-todo-text ${textClass}">${todo.content}</p>
        <div>${importancyColour}</div>
      </div>
      <button class="todo-delete-button js-todo-delete-button" data-index="${index}">x</button>
    </div>
    `
    HTML += todoHTML
  })

  document.querySelector('.js-todos').innerHTML = HTML

  document.querySelectorAll('.js-todo-check-button').forEach((checkButton) => {
    checkButton.addEventListener('click',(event) => {
      const index = event.target.dataset.index
      todos[index].done = !todos[index].done
      saveTodos()
      renderTodos()
  const button = event.target
  const todoText = button.nextElementSibling
  todoText.classList.toggle('button-checked-text')
 
  if(button.classList.contains('button-checked-button')) {
    checkButton.innerHTML = ''
    checkButton.classList.remove('button-checked-button')
  } else{checkButton.innerHTML = '&#10004;'
     checkButton.classList.add('button-checked-button')
     
  }
})

  })

  document.querySelectorAll('.js-todo-delete-button').forEach((deleteButton) => {
    deleteButton.addEventListener('click',(event) => {
      const index = event.target.dataset.index
      todos.splice(index, 1)
      saveTodos()
      renderTodos()
    })
  })
}


document.querySelector('.js-add-todo-button').        addEventListener('click', () => {
  const inputEllement = document.querySelector('.js-add-task-input')
  const inputValue = inputEllement.value.trim()

  const importancyDropdown = document.querySelector('.js-importancy-selector')
  const importancyValue = importancyDropdown.value

  if(inputValue !== '' && importancyValue !== ''){
    todos.push({content:inputValue, done:false, importancy: importancyValue})
    inputEllement.value = ''
    importancyDropdown.value = ''
    saveTodos()
    renderTodos()
  } 
})

document.querySelector('body').addEventListener('keydown', () => {
  if(event.key === 'Enter') {
     const inputEllement = document.querySelector('.js-add-task-input')
  const inputValue = inputEllement.value.trim()

   const importancyDropdown = document.querySelector('.js-importancy-selector')
  const importancyValue = importancyDropdown.value

  if(inputValue !== '' && importancyValue !== ''){
    todos.push({content:inputValue, done:false, importancy: importancyValue})
    inputEllement.value = ''
    importancyDropdown.value = ''
    saveTodos()
    renderTodos()
  } 
  }
})

function renderDate() {
  const today = dayjs()
  console.log(today)
  const hour = today.format('H')
  const todayFormated = today.format('D MMMM YYYY')
  let greeting= ''

  if(hour>=4 & hour< 12) {
    greeting = 'Good Morning'
  } 
  else if( hour >= 12 & hour< 16) {
    greeting = 'Good Day'
  }
  else if( hour >= 16 & hour< 22) {
    greeting = 'Good Evening'
  }
  else if( hour >= 22 ||  hour == 0 || hour == 1 || hour == 2 || hour == 3) {
    greeting = 'Good Night'
  }

  let greetingHTML = `
    <h1>${greeting}</h1>
    <h3>${todayFormated}</h3>
  `
  document.querySelector('.js-greeting').innerHTML = greetingHTML
}



function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos))
}

function loadTodos(){
  const stored = localStorage.getItem('todos')

  if(stored) {
    todos = JSON.parse(stored)
  }
}

    

