
function validarFormulario() {
    let correo = document.getElementById("exampleInputEmail1").value;
    let contraseña = document.getElementById("exampleInputPassword1").value;

    if (correo.trim() === "" || contraseña.trim() === "") {
        alert("Por favor, complete todos los campos.");
        return false;
    }

    return true;
}

