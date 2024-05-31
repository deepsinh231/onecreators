import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { Themeprovider } from './them/theme.jsx'

ReactDOM.createRoot(document.getElementById('onecreators')).render(
  <React.StrictMode>
    <Themeprovider >
      <RouterProvider router={App} />
    </Themeprovider>
  </React.StrictMode>,
)
