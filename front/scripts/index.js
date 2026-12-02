"http://localhost:3000/movimentacoes"

async function cadastrar() {
    const id = Number(document.getElementById("id").value);
    const produto = document.getElementById("produto").value;
    const tipo = document.getElementById("tipo").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const responsavel = document.getElementById("responsavel").value;
    
    const resposta = await fetch(url, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id,
            produto,
            tipo,  
            quantidade,
            responsavel
        })
    });

    const resultado = await resposta.json();

    document.getElementById("mensagem").innerHTML = resultado.message;

    listar ()

}

async function listar() {

    const resposta = await fetch(url);
    const dados = await resposta.json();

document.getElementById("lista"). innerHTML = "";

for (let i = 0; i < dados.length; i++) {
    document.getElementById("lista"). innerHTML += `
        <tr>
            <td>${dados[i].id}</td>
            <td>${dados[i].produto}</td>
            <td>${dados[i].tipo}</td>
            <td>${dados[i].quantidade}</td>
            <td>${dados[i].responsavel}</td>
        </tr>
    `;
}

}

async function alterar() {
    const id = Number(document.getElementById("id").value);
    const produto = document.getElementById("produto").value;   
    const tipo = document.getElementById("tipo").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const responsavel = document.getElementById("responsavel").value;

    const resposta = await fetch(`${url}/${id}`, {

        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            produto,
            tipo,
            quantidade,
            responsavel
        })
    });

    const resultado = await resposta.json();

    document.getElementById("mensagem").innerHTML = resultado.message;

    listar()
}

async function excluir() {
    const id = Number(document.getElementById("id").value);
    const resposta = await fetch(url + "/" + id, {
        method: 'DELETE'
    });
    const resultado = await resposta.json();

    document.getElementById("mensagem").innerHTML = resultado.message;
    innerText = resyultado.message;

    listar()
}

