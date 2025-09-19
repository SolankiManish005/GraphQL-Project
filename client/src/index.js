import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { ApolloClient, InMemoryCache} from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react"
import {HttpLink} from '@apollo/client/link/http'

const httpLink = new HttpLink({
  uri: "http://localhost:8000/graphql",
})

const cache = new InMemoryCache()

const client = new ApolloClient({
  link: httpLink,
  cache: cache
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ApolloProvider client={client}>
    <App />
    </ApolloProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
