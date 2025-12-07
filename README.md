# Zona AI

A modern, sleek chat interface powered by AI with a beautiful dark theme design.

## 🌟 Features

- **Modern Dark UI** - Stunning gradient design with glassmorphism effects
- **Real-time Chat** - Seamless conversation with AI assistant
- **Markdown Support** - Rich text formatting in AI responses
- **Responsive Design** - Works perfectly on all devices
- **Smooth Animations** - Elegant transitions and interactions
- **Auto-scroll** - Automatically scrolls to new messages
- **Loading States** - Beautiful animated loading indicators
- **Empty State** - Welcoming intro screen with feature highlights

## 🎨 Design Highlights

- Purple/violet/fuchsia gradient theme
- Dark mode with slate backgrounds
- Glassmorphism and backdrop blur effects
- Custom styled scrollbars (hidden for clean look)
- Smooth animations and hover effects
- Responsive grid layouts

## 🚀 Getting Started

### Prerequisites

- Node.js backend server running on `http://localhost:3000`
- Backend should have a `/text` endpoint that accepts POST requests

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/OGEN-AI.git
cd OGEN-AI
```

2. Open `index.html` in your browser or serve it using a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using VS Code Live Server
# Right-click on index.html and select "Open with Live Server"
```

3. Make sure your backend server is running on `http://localhost:3000`

## 📁 Project Structure

```
OGEN-AI/
├── index.html          # Main HTML file with Tailwind CSS
├── app.js             # JavaScript for chat functionality
└── README.md          # Project documentation
```

## 🛠️ Technologies Used

- **HTML5** - Structure
- **Tailwind CSS** - Styling (via CDN)
- **JavaScript (ES6+)** - Functionality
- **Marked.js** - Markdown parsing
- **Fetch API** - Backend communication

## 💬 API Integration

The chat interface expects a backend API with the following endpoint:

**POST** `/text`
```json
Request:
{
  "text": "user message here"
}

Response:
{
  "message": "AI response here (supports markdown)"
}
```

## ⚙️ Configuration

To change the backend URL, edit the fetch URL in `app.js`:

```javascript
const res = await fetch(`http://localhost:3000/text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: prompt })
});
```

## 🎯 Features in Detail

### Chat Interface
- Send messages by clicking the Send button or pressing Enter
- Input field and button are disabled while waiting for response
- Messages are automatically cleared after sending
- Smooth auto-scroll to latest messages

### Markdown Support
AI responses support full markdown formatting including:
- **Bold** and *italic* text
- `Code` blocks and inline code
- Lists (ordered and unordered)
- Headings (H1-H4)
- Links
- Paragraphs with proper spacing

### Empty State
When no messages are present, users see a welcoming screen with:
- Animated AI bot icon
- Welcome message
- Four feature cards explaining capabilities
- Hover effects on feature cards

## 🎨 Customization

### Colors
The color scheme uses Tailwind CSS classes. Main colors:
- Purple: `purple-600`, `purple-500`, `purple-400`
- Violet: `violet-600`, `violet-500`
- Fuchsia: `fuchsia-600`, `fuchsia-400`
- Slate: `slate-900`, `slate-800`, `slate-700`

### Branding
To change the name and tagline, edit in `index.html`:
```html
<h1>Zona AI</h1>
<p>Building to Future</p>
```

## 📱 Responsive Breakpoints

- **Mobile**: Default styling
- **Tablet/Desktop**: `sm:` breakpoint (640px+)
  - Larger text and icons
  - Two-column feature grid
  - Increased spacing

## 🐛 Known Issues

- Backend server must be running for chat to work
- CORS must be configured on backend
- Requires modern browser with ES6+ support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Your Name - [GitHub Profile](https://github.com/yourusername)

## 🙏 Acknowledgments

- Tailwind CSS for the amazing utility-first framework
- Marked.js for markdown parsing
- Design inspiration from modern AI chat interfaces

---

**Built with ❤️ using Tailwind CSS**
