let employees = [];

document.getElementById("addBtn").addEventListener("click", () => {
  let name = document.getElementById("name").value.trim();
  let profession = document.getElementById("profession").value.trim();
  let age = document.getElementById("age").value.trim();
  let message = document.getElementById("message");
  let empList = document.getElementById("empList");

  // Validation
  if (name === "" || profession === "" || age === "") {
    message.style.color = "red";
    message.innerText = "Error: Please make sure all fields are filled before adding!";
    return;
  }

  // Create employee object
  let newEmp = {
    id: employees.length + 1,
    name,
    profession,
    age
  };

  // Push to array
  employees.push(newEmp);

  message.style.color = "green";
  message.innerText = "Success: Employee added!";

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("profession").value = "";
  document.getElementById("age").value = "";

  updateUI();
});


// Function to update UI
function updateUI() {
  let empList = document.getElementById("empList");

  if (employees.length === 0) {
    empList.innerHTML = "Data not found";
    return;
  }

  empList.innerHTML = "";

  employees.map((emp) => {
    let card = document.createElement("div");
    card.className = "employee-card";

    card.innerHTML = `
      <div>
        <p><b>ID:</b> ${emp.id}</p>
        <p><b>Name:</b> ${emp.name}</p>
        <p><b>Profession:</b> ${emp.profession}</p>
        <p><b>Age:</b> ${emp.age}</p>
      </div>
      <button class="delete-btn" onclick="deleteUser(${emp.id})">Delete</button>
    `;

    empList.appendChild(card);
  });
}


// Delete user function
function deleteUser(id) {
  employees = employees.filter(emp => emp.id !== id);

  document.getElementById("message").style.color = "green";
  document.getElementById("message").innerText = "Success: Employee removed!";

  updateUI();
}
