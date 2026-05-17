function addTask(){

    let first = document.getElementById("first").value;
    let last = document.getElementById("last").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("number").value;
    let date = document.getElementById("date").value;
    let text = document.getElementById("text").value;

    if(first === "" || last === "" || email === "" || number === "" || date === "" || text === ""){
        alert("Fill all fields");
        return;
    }
    let li = document.createElement("li");

    li.innerHTML = `
        <h3>${first} ${last}</h3>
        <p>Email: ${email}</p>
        <p>Phone: ${number}</p>
        <p>Date: ${date}</p>
        <p>Message: ${text}</p>
    `;
    document.getElementById("list").appendChild(li);

    document.getElementById("first").value = "";
    document.getElementById("last").value = "";
    document.getElementById("email").value = "";
    document.getElementById("number").value = "";
    document.getElementById("date").value = "";
    document.getElementById("text").value = "";
}