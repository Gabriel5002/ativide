const ws = new WebSocket("ws://localhost:3000");

const chat = document.getElementById("chat");

ws.onmessage = (event) => {
    const msg = document.createElement("p");
    msg.textContent = event.data;
    chat.appendChild(msg);
};

function enviar(){
    const input = document.getElementById("mensagem");

    ws.send(input.value);

    input.value = "";
}