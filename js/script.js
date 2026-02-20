function handleLogin() {
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;

      if (user === "admin" && pass === "1234") {
        Swal.fire({
        title: "You Log in!",
        text: "Succefully!",
        icon: "success",
        theme: "dark"
});

        window.location.href = "personal.html"
      } else {
            swal.fire({
                title:"Please Try Again",
                text:"Unsuccessful",
                icon:"error",
                theme:"dark"
            })
        //alert("Invalid Credentials");
      }
    }
//Peronal Info
// 1. Initialize an empty array to store persons
let peopleArray = [];

function addPerson() {
    // Check if we already have 5 people
    if (peopleArray.length >= 5) {
        alert("Limit reached! You can only add 5 people.");
        return;
    }

    // 2. Capture values from the input fields
    const person = {
        name: document.getElementById('name').value,
        birthday: document.getElementById('birthday').value,
        birthplace: document.getElementById('birthplace').value,
        age: document.getElementById('age').value,
        gradeSection: document.getElementById('gradeSection').value
    };

    // Validation: Ensure name isn't empty
    if (person.name === "") {
        alert("Please enter a name.");
        return;
    }

    // 3. Use .push() to add the object to our array
    peopleArray.push(person);

    // 4. Update the display
    displayData();

    // 5. Clear inputs for the next entry
    clearInputs();
}

function displayData() {
    const tableBody = document.getElementById('displayTable');
    tableBody.innerHTML = ""; // Clear table before re-rendering

    peopleArray.forEach(p => {
        let row = `<tr>
            <td>${p.name}</td>
            <td>${p.birthday}</td>
            <td>${p.birthplace}</td>
            <td>${p.age}</td>
            <td>${p.gradeSection}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

function clearInputs() {
    document.getElementById('name').value = "";
    document.getElementById('birthday').value = "";
    document.getElementById('birthplace').value = "";
    document.getElementById('age').value = "";
    document.getElementById('gradeSection').value = "";
}