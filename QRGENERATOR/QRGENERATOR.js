let Input = document.getElementById('Input');
let Image = document.getElementById("Image");
let generate = document.getElementById("generate");
let Erromessage = document.getElementById("Erromessage");
generate.onclick = function() {

    if (Input.value === "") {
        Erromessage.textContent = "*Please Enter Valid text";
    } else {
        Erromessage.textContent = "";
        Image.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + Input.value;
    }
}