document.getElementById('add-task-button').addEventListener('click', alertMessage);
function alertMessage() {
  //Pega o elemento do DOM e coloca na variavel 'taskInput'//
  let taskInput= document.getElementById('taskInput')
  if (taskInput.value=='') {
    window.alert('necessario preencher campo')
    return
  } 
  //Modificando o valor da variavel 'taskInput' para vazio//
  taskInput.value='';
window.alert('Registrado')
}

// nome-função(parâmetros) {comandos}
// = atribuição
let x = 5; // x recebe o valor 5

// == comparação de valor
console.log('5' == 5); // true, pois compara apenas o valor

// === comparação de valor e tipo
console.log('5' === 5); // false, pois compara valor e tipo