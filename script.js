let allTask = JSON.parse(localStorage.getItem("task")) || [];
let filter = JSON.parse(localStorage.getItem("nav")) || [];

console.log(allTask);

const form = document.querySelector("form");
const leaderboards = document.querySelector(".leaderboards");
const nav = document.querySelector(".filter-nav ul");

class Tasks {
  constructor(task_name, task_category) {
    this.task_id = this.generateID();
    this.task_name = task_name;
    this.task_category = task_category;
    this.task_status = "Pending";
    this.task_timestamp = new Date();
  }

  generateID() {
    return String(Math.floor(Math.random() * 10000)).padStart(0, 5);
  }

  details() {
    return `ID: ${this.task_id} || Name: ${this.task_name} || Category: ${this.task_category} || ${this.task_status} || ${this.task_timestamp}`;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#task").value;
  const category = document.querySelector("#category").value;
  const task = new Tasks(name, category);
  allTask.push(task);
  localStorage.setItem("task", JSON.stringify(allTask, null, 2));
  setTimeout(() => {
    display();
  }, 1000);
  form.reset();
});

nav.addEventListener('click', (e) => {
  console.log('its clicked');
})

function display() {
  leaderboards.innerHTML = "";
  nav.innerHTML = "";

  if (allTask.length === 0) {
    leaderboards.innerHTML = ` 
      <div style="text-align: center; margin: 100px 0 ;"> Create a Task </div>
    `;
  }

  allTask.forEach((task) => {
    const div_list = document.createElement("div");
    div_list.setAttribute("data-id", `${task.task_id}`);
    div_list.innerHTML = `
                <div> ${task.task_id} </div>
                <div> ${task.task_name} </div>
                <div> ${task.task_category} </div>
                <div> 
                <label for="status">
                    <select name="status" id="status" class="status-select" required>
                        <option value="Pending">Pending</option>
                        <option value="Complete">Complete</option>
                    </select> 
                </div>
                <div> 
                    <button class="complete-btn">Complete</button>
                    <button class="delete-btn">Delete</button>
                </div>
            `;
    div_list.classList.add("list");

    leaderboards.append(div_list);
  });

  filter_nav();
}

function filter_nav() {
  nav.innerHTML = ""; // Clear the UI so we don't double the buttons
  nav.innerHTML = `<li><a href="#" class="active">All</a></li>`;
  filter = []; // Reset the local tracker

  allTask.forEach((task) => {
    // Check if we have already added this category to our nav
    const alreadyExists = filter.includes(task.task_category);

    if (!alreadyExists) {
      const list = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.href = "#"; // Prevent page refresh
      anchor.className = "filter-link";
      anchor.innerHTML = task.task_category;

      list.append(anchor);
      nav.append(list);

      // Add to our tracker so we don't create this category button again
      filter.push(task.task_category);
    }
  });

  // Save the unique categories found
  localStorage.setItem("nav", JSON.stringify(filter));
}

leaderboards.addEventListener("click", (e) => {
  const target = e.target;
  const listItem = target.closest(".list");

  switch (true) {
    case target.matches(".delete-btn"):
      const idToRemove = listItem.dataset.id;

      if (listItem) {
        const id = listItem.dataset.id;
        console.log("Found ID:", id);
        allTask = allTask.filter((task) => task.task_id != idToRemove);
      }

      localStorage.setItem("task", JSON.stringify(allTask));
      leaderboards.innerHTML = "";
      display();
      break;

    case target.matches(".complete-btn"):
      const findList = listItem.dataset.id;

      if (listItem) {
        const returnList = allTask.find((task) => task.task_id === findList);

        if (returnList.task_status === "Pending") {
          return alert("Finish the task first");
        }

        console.log(returnList);
        console.log("clicked complete btn");
      }

      break;
  }
});

leaderboards.addEventListener("change", (e) => {
  // Check if the element changed was a status select
  if (e.target.classList.contains("status-select")) {
    const target = e.target;
    const listItem = target.closest(".list");
    const idToUpdate = listItem.dataset.id;
    const newValue = target.value; // This gets "Pending" or "Complete"

    // Update the Object in your Array
    const task = allTask.find((t) => t.task_id == idToUpdate);
    if (task) {
      task.task_status = newValue;
      console.log(`Task ${idToUpdate} updated to ${newValue}`);
    }

    // Save to LocalStorage so it stays after refresh
    localStorage.setItem("task", JSON.stringify(allTask));
  }
});

display();
