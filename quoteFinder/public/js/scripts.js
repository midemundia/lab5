alert("Script file successfully accessed!");
//Event listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks) {
    authorLink.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo() {
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();

    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    //console.log(data);
    let authorInfo = document.querySelector("#authorInfo");
    authorInfo.innerHTML = `<h1> ${data[0].firstName}
                        ${data[0].lastName} </h1>`;
    authorInfo.innerHTML += `<img src="${data[0].portrait}" 
    width="200"><br>`;
    
    if (data[0].dob) {
        authorInfo.innerHTML += `<strong>Born:</strong> ${data[0].dob}<br>`;
    }
    if (data[0].dod) {
        authorInfo.innerHTML += `<strong>Died:</strong> ${data[0].dod}<br>`;
    }    
    if (data[0].sex) {
        authorInfo.innerHTML += `<strong>Sex:</strong> ${data[0].sex}<br>`;
    }
    if (data[0].profession) {
        authorInfo.innerHTML += `<strong>Profession:</strong> ${data[0].profession}<br>`;
    }
    if (data[0].country) {
        authorInfo.innerHTML += `<strong>Country:</strong> ${data[0].country}<br>`;
    }
    if (data[0].biography) {
        authorInfo.innerHTML += `<br><strong>Biography:</strong><br><p>${data[0].biography}</p>`;
    }
    console.log(data);
}
