import React from "react";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import BlogList from "./components/BlogList";
import BlogForm from "./components/BlogForm";
import "./App.scss";

const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      errorPolicy: "all",
    },
    query: {
      errorPolicy: "all",
    },
  },
});

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="app">
        <header className="app-header">
          <h1>📝 Blogger</h1>
          <p>Share your thoughts with the world</p>
        </header>

        <main className="app-main">
          <BlogForm />
          <BlogList />
        </main>

        {/* <footer className="app-footer">
          <p>&copy; 2024 Blogger - Full Stack Blog Application</p>
        </footer>*/}
      </div>
    </ApolloProvider>
  );
}

export default App;
