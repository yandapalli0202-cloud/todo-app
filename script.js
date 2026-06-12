const button = document.querySelector("button");
const input = document.querySelector("input");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {
    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");
    li.textContent = input.value;

    // Create a Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete the task when the button is clicked
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    // Add the Delete button to the list item
    li.appendChild(deleteBtn);

    // Add the list item to the task list
    list.appendChild(li);

    // Clear the input field
    input.value = "";
});
