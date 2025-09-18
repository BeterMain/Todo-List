# Todo-List

A simple, lightweight Todo List web app built with HTML, CSS, and JavaScript.

## Table of Contents

- [Features](#features)  
- [Demo / Screenshots](#demo–screenshots)  
- [Installation](#installation)  
- [Usage](#usage)  
- [Project Structure](#project-structure)  
- [Contributing](#contributing)  
- [License](#license)  

---

## Features

- Add new todos  
- Mark todos as complete/incomplete  
- Remove todos  
- Client-side only (no backend required)  
- Clean, simple UI  

## Demo / Screenshots
![Main view](to-do-list.png)  

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/BeterMain/Todo-List.git
   ```

2. Navigate into the project folder:

   ```bash
   cd Todo-List
   ```

3. Open **index.html** in your web browser (double-click, or via the browser’s “Open File” option).

Alternatively, you can serve via a local HTTP server:

```bash
# e.g., with Python 3:
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

---

## Usage

- Type a task into the input field, press *Enter* or click “Add” to create a new todo.  
- Click on a todo to toggle its completed status.  
- Click a delete/remove icon (if implemented) to delete a todo.  

---

## Project Structure

```
Todo-List/
├── index.html        ← Main HTML file
├── style.css         ← Styles for layout & appearance
└── app.js            ← JavaScript logic: todo creation, toggling, deletion
```

---
