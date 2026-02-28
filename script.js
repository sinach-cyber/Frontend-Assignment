let count = 0;

const counter = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

function updateCounter() {
  counter.textContent = count;
}
incrementBtn.addEventListener("click", () => {
  count++;
  updateCounter();
});

decrementBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCounter();
  }
});
resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});

//2.  USERS SECTION

const loadUsersBtn = document.getElementById("loadUsers");
const usersContainer = document.getElementById("usersContainer");

loadUsersBtn.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(resonse => resonse.json())
    .then(users => {
      usersContainer.innerHTML = "";
      users.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("user-card");

        card.innerHTML = `
        <h3>${user.name}<h3>
        <p><strong>Email:</strong> ${user.email}<p>
        <p><strong>Phone:</strong>${user.phone}</p>
        <p><strong>Company</strong>${user.company.name}</p>
        `;
        usersContainer.appendChild(card);
      });
    })
    .catch(error => {
      usersContainer.innerHTML = "<p>Failed to load users.</p>"
      console.error(error);
    });
});

// 3 DARK / LIGHT MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Light Mode";
  } else {
    themeToggle.textContent = "Dark Mode";
  }
});