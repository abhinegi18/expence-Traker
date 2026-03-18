let expenseForm = document.getElementById("expense-form");
let amount = document.getElementById("amount");
let Description = document.getElementById("Description");
let category = document.getElementById("category");
let expenseContainer = document.getElementById("expense-container");


expenseForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let dsc = Description.value;
    let amt = amount.value;
    let cat = category.value;

    if (dsc === "" || amt === "" || cat === "") {
        alert("please fill the form");
        return;
    }

    let div = document.createElement("div");
    div.classList.add("expense-items");

    div.innerHTML = `
    ${dsc} ${amt} ${cat}
    <button class="delete-button">Delete</button>
    `;

    expenseContainer.appendChild(div);

    let deleteBtn = div.querySelector(".delete-button");

    deleteBtn.addEventListener("click", function () {
        expenseContainer.removeChild(div);
    });
})