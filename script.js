document.getElementById("loginBtn").addEventListener("click", function() {

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // Credenciales de prueba
    let userCorrecto = "admin";
    let passCorrecto = "traxion123";

    if(usuario === userCorrecto && password === passCorrecto) {
        
        window.location.href = "home.html";
    } else {
        error.textContent = "Usuario o contraseña incorrectos";
    }

});