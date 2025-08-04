# 📝 Blogger - Full Stack Blog Web Application

A modern, responsive blog application built with React.js frontend and Node.js/GraphQL backend, using MongoDB for data persistence.

## ✨ Features

- **📱 Responsive Design**: Works seamlessly across all devices
- **⚡ Real-time Updates**: Posts appear instantly with auto-refresh
- **🎨 Modern UI**: Beautiful gradient design with smooth animations
- **🔧 GraphQL API**: Efficient data fetching and mutations
- **💾 MongoDB**: Persistent data storage with MongoDB Atlas
- **🚀 Fast Development**: Built with Vite for lightning-fast builds

## 🏗️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Apollo Client** - GraphQL client
- **SCSS** - Advanced CSS styling
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Apollo Server** - GraphQL server
- **Mongoose** - MongoDB ODM
- **MongoDB Atlas** - Cloud database

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### 1. Clone and Setup
```bash
# Navigate to the project directory
cd Blogger

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Start the Backend
```bash
cd backend
npm run dev
```
The GraphQL server will start at `http://localhost:4000/graphql`

### 3. Start the Frontend
```bash
cd frontend
npm run dev
```
The React app will open at `http://localhost:3000`

## 📊 GraphQL Schema

### Queries
```graphql
query GetPosts {
  posts {
    id
    title
    content
    createdAt
  }
}
```

### Mutations
```graphql
mutation AddPost($title: String!, $content: String!) {
  addPost(title: $title, content: $content) {
    id
    title
    content
    createdAt
  }
}
```

## 🎯 Usage

1. **View Posts**: All blog posts are displayed on the homepage
2. **Add New Post**: Use the form at the top to create new posts
3. **Real-time Updates**: Posts automatically refresh every 3 seconds
4. **Responsive**: Works perfectly on mobile, tablet, and desktop

## 🔧 Configuration

### Environment Variables
The backend uses a `config.env` file with:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `PORT`: Server port (default: 4000)

### Database
The app connects to MongoDB Atlas using the provided connection string. Posts are stored in the `blogger` database.

## 📁 Project Structure

```
Blogger/
├── backend/
│   ├── models/
│   │   └── Post.js          # MongoDB schema
│   ├── schema/
│   │   ├── typeDefs.js      # GraphQL schema
│   │   └── resolvers.js     # GraphQL resolvers
│   ├── config.env           # Environment variables
│   ├── index.js             # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BlogForm.jsx
│   │   │   ├── BlogForm.scss
│   │   │   ├── BlogList.jsx
│   │   │   └── BlogList.scss
│   │   ├── App.jsx
│   │   ├── App.scss
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🎨 Features in Detail

### Frontend Components
- **BlogForm**: Form for creating new posts with validation
- **BlogList**: Displays all posts with loading states and error handling
- **Responsive Design**: Mobile-first approach with breakpoints

### Backend Features
- **GraphQL API**: Type-safe queries and mutations
- **Error Handling**: Comprehensive error management
- **Auto-refresh**: Posts update automatically
- **MongoDB Integration**: Persistent data storage

## 🚀 Deployment

### Backend Deployment (Render/Heroku)
1. Push to GitHub
2. Connect to Render/Heroku
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Update GraphQL endpoint in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Designed for optimal user experience
- Clean, maintainable code structure

---

**Happy Blogging! 🎉** 