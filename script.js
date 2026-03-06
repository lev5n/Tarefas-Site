/*
 * Sistema de Tarefas - Desenvolvido por lev5n
 * GitHub: https://github.com/lev5n
 * © 2026 - Todos os direitos reservados
 * Uso não autorizado é proibido
 */

// proteção básica contra cópia
(function() {
    'use strict';
    const autor = 'lev5n';
    const github = 'https://github.com/lev5n';

    // verificar integridade básica
    if (typeof console !== 'undefined') {
        console.log(`%c🔒 Sistema protegido por ${autor}`, 'color: #e50914; font-weight: bold; font-size: 14px;');
        console.log(`%c📋 GitHub: ${github}`, 'color: #1e90ff; font-size: 12px;');
        console.log('%c⚠️  Este código é protegido por direitos autorais', 'color: #ff6b35; font-style: italic;');
    }
})();

// cadastrar usuário
function cadastrar(){

    let usuario = document.getElementById("novoUsuario").value
    let senha = document.getElementById("novaSenha").value

    if(usuario === "" || senha === ""){
        alert("Preencha todos os campos!")
        return
    }

    // adicionar novo usuário à lista
    let todosUsuarios = JSON.parse(localStorage.getItem("listaUsuarios")) || [];
    
    // verificar se usuário já existe
    if(todosUsuarios.some(u => u.usuario === usuario)){
        alert("Usuário já cadastrado!")
        return
    }

    // salvar novo usuário
    todosUsuarios.push({usuario: usuario, senha: senha, dataCriacao: new Date().toLocaleString()});
    localStorage.setItem("listaUsuarios", JSON.stringify(todosUsuarios));

    // criar entrada no banco de dados
    let todosBD = JSON.parse(localStorage.getItem("bancoDados")) || {};
    todosBD[usuario] = {tarefas: [], dataCriacao: new Date().toLocaleString()};
    localStorage.setItem("bancoDados", JSON.stringify(todosBD));

    document.getElementById("msgCadastro").innerText = "✅ Usuário cadastrado com sucesso!"
    document.getElementById("novoUsuario").value = "";
    document.getElementById("novaSenha").value = "";
}

// inicializar app com usuário de teste
function inicializarApp(){
    let listaUsuarios = localStorage.getItem("listaUsuarios");
    
    if(!listaUsuarios || listaUsuarios === "[]"){
        preencherTeste();
    }
}

// preencher com dados de teste
function preencherTeste(){
    let usuario = "teste";
    let senha = "123";
    
    let todosUsuarios = JSON.parse(localStorage.getItem("listaUsuarios")) || [];
    
    // verificar se já existe
    if(!todosUsuarios.some(u => u.usuario === usuario)){
        todosUsuarios.push({usuario: usuario, senha: senha, dataCriacao: new Date().toLocaleString()});
        localStorage.setItem("listaUsuarios", JSON.stringify(todosUsuarios));
    }

    // criar dados de teste no BD
    let todosBD = JSON.parse(localStorage.getItem("bancoDados")) || {};
    if(!todosBD[usuario]){
        todosBD[usuario] = {tarefas: ["Aprender HTML", "Aprender CSS", "Aprender JavaScript"], dataCriacao: new Date().toLocaleString()};
    }
    localStorage.setItem("bancoDados", JSON.stringify(todosBD));

    // preencher inputs
    if(document.getElementById("usuario")){
        document.getElementById("usuario").value = "teste";
        document.getElementById("senha").value = "123";
    }
    
    alert("✅ Dados de teste carregados!\nAgora clique em 'Entrar' com:\nUsuário: teste\nSenha: 123");
}

// login
function login(){

    let usuario = document.getElementById("usuario").value
    let senha = document.getElementById("senha").value

    let todosUsuarios = JSON.parse(localStorage.getItem("listaUsuarios")) || [];
    let usuarioEncontrado = todosUsuarios.find(u => u.usuario === usuario && u.senha === senha);

    if(usuarioEncontrado){
        // salvar usuário logado
        localStorage.setItem("usuarioLogado", usuario);

        // registrar login no histórico
        let historicoLogins = JSON.parse(localStorage.getItem("historicoLogins")) || [];
        historicoLogins.push({usuario: usuario, data: new Date().toLocaleString()});
        localStorage.setItem("historicoLogins", JSON.stringify(historicoLogins));

        window.location.href = "tarefas.html"

    }else{
        document.getElementById("msg").innerText = "❌ Login inválido"
    }
}

// array para guardar tarefas
let tarefas = [];
let usuarioAtual = localStorage.getItem("usuarioLogado");

// carregar tarefas ao abrir página
function carregarTarefas(){
    if(usuarioAtual){
        let todosBD = JSON.parse(localStorage.getItem("bancoDados")) || {};
        tarefas = todosBD[usuarioAtual]?.tarefas || [];
        
        let lista = document.getElementById("lista")
        lista.innerHTML = "";
        tarefas.forEach(tarefa => {
            let item = document.createElement("li")
            item.innerText = tarefa
            lista.appendChild(item)
        })
        
        atualizarSeletor()
    }
}

// adicionar tarefas
function adicionar(){

    let tarefa = document.getElementById("tarefa").value

    if(tarefa === ""){
        alert("Digite uma tarefa!")
        return
    }

    tarefas.push(tarefa)

    // salvar no banco de dados
    let todosBD = JSON.parse(localStorage.getItem("bancoDados")) || {};
    if(!todosBD[usuarioAtual]){
        todosBD[usuarioAtual] = {tarefas: [], dataCriacao: new Date().toLocaleString()};
    }
    todosBD[usuarioAtual].tarefas = tarefas;
    localStorage.setItem("bancoDados", JSON.stringify(todosBD));

    let lista = document.getElementById("lista")
    let item = document.createElement("li")
    item.innerText = tarefa
    lista.appendChild(item)

    document.getElementById("tarefa").value = ""

    atualizarSeletor()
}

// atualizar seletor de tarefas
function atualizarSeletor(){
    let seletor = document.getElementById("tarefasSeletor")
    seletor.innerHTML = '<option value="">Selecione uma tarefa para apagar</option>'

    tarefas.forEach((tarefa, index) => {
        let option = document.createElement("option")
        option.value = index
        option.innerText = tarefa
        seletor.appendChild(option)
    })
}

// apagar tarefa selecionada
function apagarTarefaSelecionada(){
    let seletor = document.getElementById("tarefasSeletor")
    let index = seletor.value

    if(index === ""){
        alert("Selecione uma tarefa!")
        return
    }

    tarefas.splice(index, 1)

    // salvar no banco de dados
    let todosBD = JSON.parse(localStorage.getItem("bancoDados")) || {};
    todosBD[usuarioAtual].tarefas = tarefas;
    localStorage.setItem("bancoDados", JSON.stringify(todosBD));

    let lista = document.getElementById("lista")
    lista.innerHTML = ""

    tarefas.forEach(tarefa => {
        let item = document.createElement("li")
        item.innerText = tarefa
        lista.appendChild(item)
    })

    atualizarSeletor()
    alert("Tarefa apagada!")
}

// fazer logout e voltar para login
function logout(){
    if(confirm("Tem certeza que deseja sair da conta?")){
        localStorage.removeItem("usuarioLogado");
        window.location.href = "index.html"
    }
}