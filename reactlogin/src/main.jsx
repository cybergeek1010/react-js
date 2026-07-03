import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './Login.jsx'
import Home from './Home.jsx'
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import NotFound from './notfound.jsx';
import Counter from './Counter.jsx';
import Post from './post.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element:<Home/>,
    errorElement:<NotFound/>
  },
  {
    path:'/login',
    element:<Login/>
  },
  {
    path:'/counter',
    element:<Counter/>
  },
  {
    path:'/post/:id',
    element:<Post/>
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
