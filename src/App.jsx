import React from 'react'
import "./App.css";
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/routes';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes/>
      </BrowserRouter>
      <ToastContainer
        autoClose={2000}
      />
    </>
  )
}

export default App
