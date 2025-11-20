if (localStorage.getItem('tarefas') == null) {
    localStorage.setItem('tarefas', JSON.stringify({tarefas: []}))
}

function carregar_tarefas() {
    for (tarefa of JSON.parse(localStorage.getItem('tarefas').tarefas)) {
        const op = document.createElement('option')
        op.innerText = tarefa
        document.querySelector('select').appendChild(op)
    }
}

carregar_tarefas()

function adicionar_tarefa() {
    JSON.parse(localStorage.getItem('tarefas').tarefas).push(document.querySelector("input[type='text']").value)
    
}

document.querySelector("input[type='button']").addEventListener('click', adicionar_tarefa)