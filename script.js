if (localStorage.getItem('dados') == null) {
    localStorage.setItem('dados', JSON.stringify({tarefas: []}))
}

function carregar_tarefas() {
    for (let tarefa of JSON.parse(localStorage.getItem('dados')).tarefas) {
        const op = document.createElement('option')
        op.innerText = tarefa
        document.querySelector('select').appendChild(op)
    }
}

carregar_tarefas()

function nova_tarefa() {
    const dados = JSON.parse(localStorage.getItem('dados'))
    dados.tarefas.push(document.querySelector("input[type='text']").value)
    localStorage.setItem('dados', JSON.stringify(dados))
    document.querySelector('select').innerHTML = ''
    carregar_tarefas()
}

document.querySelector("input[type='button']").addEventListener('click', nova_tarefa)