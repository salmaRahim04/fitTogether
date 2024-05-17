import './App.css';
import HomePage from './Components/HomePage';
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import SignUp from './Components/SignUp';
import Login from './Components/Login';
import LoginUser from './Components/LoginUser';
import { Dashboard } from './Components/Dashboard';
import { Products } from './Components/Products';

function App() {
  const router = createBrowserRouter([
    {
      path: "/SignUp",
      element: (
       <SignUp/>
      ),
    },
    {
      path: "/Login",
      element: (
       <Login/>
      ),
    },
    {
      path: "/WhichUser",
      element: (
       <LoginUser/>
      ),
    },
    {
      path: "/Dashboard",
      element: (
       <Dashboard/>
      ),
    },
    {
      path: "/Products",
      element: (
       <Products/>
      ),
    },
    {
      path: "/",
      element: (
       <HomePage/>
      ),
    },
   
  ]);
  return (
    <div className="App">
        <RouterProvider router={router} />
    </div>
  );
}

export default App;
