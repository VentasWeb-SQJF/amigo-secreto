let amigos = [];

function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let amigoNombre = amigoInput.value.trim();

    if (amigoNombre === '') {
        alert('Por favor, ingrese un nombre válido.');
        return;
    }

    if (amigos.includes(amigoNombre)) {
        alert('Este nombre ya ha sido añadido.');
        return;
    }

    amigos.push(amigoNombre);
    amigoInput.value = '';
    mostrarAmigos();
}

function mostrarAmigos() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Agregue al menos dos amigos para realizar el sorteo.');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSecreto = amigos[indiceAleatorio];

    let resultadoElement = document.getElementById('resultado');
    resultadoElement.textContent = `El amigo secreto es: ${amigoSecreto}`;
}
