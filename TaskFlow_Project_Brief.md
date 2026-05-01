# Project Request: "TaskFlow" – A Dynamic Productivity Dashboard

**Client:** Modern-Day Freelancer (Tech Startup)
**Goal:** Create a lightweight, high-performance task management interface that feels snappy and professional.

---

### Project Brief
I am looking for a developer to build **TaskFlow**, a mini-dashboard to help me track my daily project deliverables. I need a single-page application that doesn't just list tasks but allows me to manage them dynamically without page reloads.

#### Core Technical Requirements
The project must be built using **Vanilla JavaScript** (no frameworks). I specifically want to see the application of:
* **DOM Manipulation:** Creating and removing elements dynamically.
* **Objects & Arrays:** Using an array of objects to store task data (ID, title, category, status).
* **Event Listeners & Delegation:** Using a single listener on parent containers to handle actions for multiple buttons to keep the code efficient.

---

### 1. Key Features

* **Smart Task Entry & Categorization**
    A form that captures the task name and a category (e.g., Work, Personal, Urgent). Upon submission, the task must be added to a JavaScript array as an object and then rendered to the DOM.
* **Interactive List Management (Delegation)**
    Each task item should have "Complete" and "Delete" buttons. You must use **event delegation** on the main list container to detect which button was clicked, then update the underlying data array and the UI accordingly.
* **Dynamic Category Filtering**
    A row of "Filter" buttons (All, Work, Personal, etc.). Clicking a filter should parse the array of objects and display only the tasks that match the selected category.

---

### 2. Design Specifications

I want a "Linear-inspired" dark mode aesthetic. It should look modern, clean, and expensive.

* **Color Palette**
    * **Background:** `#0B0E11` (Deep Charcoal)
    * **Surface/Cards:** `#15191C`
    * **Primary Accent:** `#5E6AD2` (Electric Indigo)
    * **Success:** `#2EB88A`
    * **Text:** `#F7F8F8` (Off-white) and `#8A8F98` (Muted gray for details)
* **Typography**
    * **Primary Font:** Inter or System Sans-Serif.
    * **Headings:** Semi-bold, tight letter spacing.
    * **Body:** 14px or 15px for a "pro" dashboard feel.
* **Visual Flair**
    * 6px border-radius on all cards and buttons.
    * Subtle `1px solid #282D35` borders.
    * Smooth transitions (0.2s) on hover states.

---

### 3. Functional Requirements

1.  **Empty State:** If there are no tasks in the array, show a message saying "Your flow is clear. Add a task to begin."
2.  **Validation:** Do not allow empty tasks to be submitted.
3.  **State Management:** When a task is marked "Complete," its object property `isCompleted` should toggle to `true`, and the UI should reflect this with a strikethrough and lowered opacity.

---

### Deliverables
* A single `index.html` file.
* A single `style.css` file.
* A single `script.js` file with clean, commented logic explaining the delegation and array methods used.

---

**How soon can you have a functional prototype ready?**
