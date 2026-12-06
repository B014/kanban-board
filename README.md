
Kanban Board — Static Layout (Week 1)

A clean, responsive static Kanban board built with semantic HTML5 and modern CSS3. This project establishes the UI structure, reusable task card components, and CSS custom properties ahead of adding interactive JavaScript functionality in Week 2.

Features

• Semantic HTML Structure: Uses <header>, <form>, <main>, <section>, and <article> tags with predictable, JavaScript-ready class names (.board, .column, .task-card, .priority).
• 3-Column CSS Grid Layout: Arranges To Do, In Progress, and Done columns side-by-side on desktop screens using grid-template-columns: repeat(3, 1fr).
• Color-Coded Priority Labels: Uses CSS variables (:root) to style High, Medium, and Low priority badges consistently.
• Responsive Design (Stretch Goal): Automatically stacks columns vertically on screens narrower than 700px using a CSS media query.

Project Structure
- `index.html` - Semantic markup for header, form, columns, and sample cards
- `style.css` - CSS variables, Grid layout, card styles, and mobile media query
- `script.js` - Reserved for Week 2 JavaScript interactivity
- `README.md` - Project documentation

How to Run Locally

1. Clone this repository:
git clone <my-repository-url>
Use code with caution.
2. Open index.html directly in any web browser (or run via VS Code Live Server).

Next Steps (Week 2)

• Connect the Add Task form to dynamically create and append new task cards.
• Add drag-and-drop or status-switching functionality across columns and update task counts automatically.