function validarLogin(event) {
    event.preventDefault();

    localStorage.setItem("usuario", "pedro")
    localStorage.setItem("senha", "senhapedro")
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    let storage = localStorage.getItem('usuario');
    let senhaadmstorage = localStorage.getItem('senha');
    if (username === storage && password === senhaadmstorage) {

        alert("Login bem-sucedido!");

        window.location.href = 'index.html'; 
    } else {
  
        alert("Usuário ou senha incorretos.");
    }
}

function validarLogin1(event) {
    event.preventDefault();

    localStorage.setItem("usuarioadm", "pedroadm")
    localStorage.setItem("senhaadm", "senhapedroadm")

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    let storageadm = localStorage.getItem('usuarioadm');
    let senhastorage = localStorage.getItem('senhaadm');

    let nome = localStorage.getItem('usuario');
    if (username === storageadm && password === senhastorage) {
        alert("Login bem-sucedido!");
        

        window.location.href = 'index.html'; 
    } else {
  
        alert("Usuário ou senha incorretos.");
        window.location.href = 'admin.html'; 
    }
}



