# Todo App - Local Storage

A modern, feature-rich to-do list application built with React. Save your tasks locally and stay organized!

## Features

✨ **Core Features**
- ✅ Add, edit, and delete todos
- 💾 Automatic local storage persistence
- 🔍 Search functionality
- 🏷️ Filter by status (All, Pending, Completed)
- 📊 Statistics dashboard
- 🎯 Priority levels (Low, Medium, High)
- 📅 Due dates
- 📝 Detailed descriptions
- ✔️ Mark todos as complete/incomplete
- 🗑️ Bulk clear completed todos

## Technology Stack

- **Frontend**: React 18
- **Styling**: CSS3 with modern design
- **Storage**: Browser's LocalStorage API
- **ID Generation**: UUID
- **Package Manager**: npm

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Comradeibm/todo-app.git
   cd todo-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Adding a Todo
1. Click the "+ Add New Todo" button
2. Enter a title (required)
3. Add a description (optional)
4. Select a priority level
5. Set a due date (optional)
6. Click "Add Todo"

### Managing Todos
- **Complete a todo**: Click the checkbox next to the todo
- **Edit a todo**: Click the ✏️ button to modify details
- **Delete a todo**: Click the 🗑️ button to remove
- **Search**: Use the search box to filter todos by title or description
- **Filter**: Use filter buttons to view All, Pending, or Completed todos

### Statistics
The dashboard shows:
- Total number of todos
- Number of completed todos
- Number of pending todos
- Completion percentage with progress bar

## Project Structure

```
todo-app/
├── src/
│   ├── components/
│   │   ├── TodoForm.js         # Form to add new todos
│   │   ├── TodoList.js         # List container
│   │   ├── TodoItem.js         # Individual todo item
│   │   ├── TodoStats.js        # Statistics display
│   │   └── FilterButtons.js    # Filter controls
│   ├── styles/
│   │   ├── TodoForm.css
│   │   ├── TodoList.css
│   │   ├── TodoItem.css
│   │   ├── TodoStats.css
│   │   └── FilterButtons.css
│   ├── App.js                  # Main app component
│   ├── App.css                 # Main styles
│   └── index.js                # Entry point
├── public/
│   └── index.html
├── package.json
└── README.md
```

## Local Storage

Todos are automatically saved to the browser's localStorage under the key `todos`. This means:
- Your todos persist even after closing the browser
- Data is stored locally on your device
- No server or internet connection required
- Storage limit is typically 5-10MB per domain

### Data Structure

Each todo is stored as a JSON object:
```javascript
{
  id: "uuid-string",
  title: "Todo title",
  description: "Optional description",
  priority: "low|medium|high",
  dueDate: "YYYY-MM-DD",
  completed: false,
  createdAt: "ISO-8601-timestamp"
}
```

## Features in Detail

### Priority System
- **Low**: Green priority indicator
- **Medium**: Orange priority indicator
- **High**: Red priority indicator

### Overdue Detection
- Todos with due dates in the past are marked as overdue
- Overdue pending todos show a red border and highlight
- Completed todos don't show as overdue

### Search Functionality
- Real-time search across todo titles and descriptions
- Case-insensitive matching
- Works with all filters

### Responsive Design
- Works great on desktop, tablet, and mobile
- Optimized touch targets for mobile devices
- Adaptive layouts

## Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm test`
Launches the test runner in interactive watch mode.

## Tips & Tricks

- 📌 **Pin Important Todos**: Use high priority and set near-future due dates
- 🎯 **Quick Win**: Start by completing low-priority items for motivation
- 📅 **Plan Ahead**: Set due dates to organize your tasks timeline
- 🔍 **Find Quickly**: Use search for projects with many todos
- ✨ **Stay Fresh**: Regularly clear completed todos to reduce clutter

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript
- LocalStorage API
- CSS Grid & Flexbox

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Limitations

- **Storage**: Limited to browser's localStorage capacity (5-10MB typically)
- **Sync**: Data is not synced across devices or browsers
- **Offline**: Requires no internet, but data doesn't sync to cloud
- **Persistence**: Clearing browser data will delete todos

## Future Enhancements

- [ ] Cloud sync with Firebase/Supabase
- [ ] Categories/Projects for organizing todos
- [ ] Recurring todos
- [ ] Reminders and notifications
- [ ] Dark mode theme
- [ ] Export/Import todos (CSV, JSON)
- [ ] Multi-device sync
- [ ] Collaboration features
- [ ] Time tracking for todos
- [ ] Subtasks support

## Keyboard Shortcuts

(Coming soon!)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, issues, or suggestions, please open an issue on GitHub.

## Author

Created with ❤️ by Comradeibm

---

**Happy organizing!** 📝✨
