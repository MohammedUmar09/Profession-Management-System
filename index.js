let user = document.querySelector(".add");
user.addEventListener("click", addUser);

function addUser(event){
    let userBtn = event.target;

    let userDetails = {
        name: document.getElementById("name").value,
        profession: document.getElementById("profession").value,
        age: document.getElementById("age").value
    }

    let message = document.querySelector(".msg");
    if(userDetails.name == "" || userDetails.profession == "" || userDetails.age == "") {
        message.innerHTML = "Error :Please Make sure All the field before adding in an emplyee";
        message.classList.add("error");
        message.classList.remove("success");
        return;
    }
    else{
        message.innerHTML = "Success : Message Added";
        message.classList.add("success");
    }


    let user = document.querySelector(".container-3");
    //let arr = [];
    //arr.append(user.innerHTML)
    user.innerHTML += `
    <div class="user-container">
        <div class="user-content">
            <p>${userDetails.name}</p>
            <p>${userDetails.profession}</p>
            <p>${userDetails.age}</p>
        </div>
        <div>
            <button class="delete-btn">Delete</button>
        </div>
    </div>
    `;

    let removeBtns = document.querySelectorAll(".delete-btn");
    removeBtns.forEach((item) => {
        item.addEventListener("click", deleteUser);
    });
}

function deleteUser(event){
    let currentDelete = event.target;
    //currentDelete.parentElement.parentElement.remove();
    currentDelete.closest(".user-container").remove();
}