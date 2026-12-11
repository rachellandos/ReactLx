import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./App.css";

import MainGoal from "./components/MainGoal";
import Card from "./components/Card";
import { cGoalsData } from "./data/ourData";
import CourseGoal from "./components/CourseGoal";
import FirstComponent from "./components/FirstComponent";
import Login from "./components/auth/Login";
import Discount from "./components/Discount";
import Delete from "./components/Delete";
import CardBox from "./components/cards/CardBox";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import FrontOffice from './components/layouts/FrontOffice';
import ErrorPage from './pages/ErrorPage';
import CourseList from './pages/CoursesList';
import CourseDetails from './pages/CourseDetails';
import ChristmasPresents from './pages/ChristmasPresents';
import ChristmasPresentsDetails from './pages/ChristmasPresentsDetails';
import ShoppingList from './components/ShoppingList'
import RickAndMorty from './pages/RickAndMortyAPI';
import Holidays from './pages/Holidays';
import Signup from './pages/auth/Signup';
import { AuthProvider } from './contexts/AuthContext';
import LoginPage from './pages/auth/Login';
import ProtectedRoute from './components/layouts/ProtectedRoute';

const routes = createBrowserRouter([
  {
    path: "/", element: <FrontOffice />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Homepage /> },
      {
        element: <ProtectedRoute allowedRoles={["student"]} />,
        children: [{ path: "/content", element: <ContentPage /> }],
      },
      {
        element: <ProtectedRoute />,
        children: [{ path: "/courses", element: <CourseList /> }],
      },
      { path: "/course-details/:name", element: <CourseDetails /> },
      { path: "/card-box", element: <CardBox /> },
      { path: "/delete", element: <Delete /> },
      { path: "/discount", element: <Discount /> },
      { path: "/login", element: <Login /> },
      { path: "/first-component", element: <FirstComponent /> },
      { path: "/course-goal", element: <CourseGoal {...cGoalsData} /> },
      { path: "/prendas-de-natal", element: <ChristmasPresents /> },
      { path: "/prendas-de-natal/:responsavel/:id", element: <ChristmasPresentsDetails /> },
      { path: "/card", element: <Card /> },
      { path: "/main-goal", element: <MainGoal {...cGoalsData} /> },
      { path: "/shopping-list", element: <ShoppingList /> },
      { path: "/rick-and-morty", element: <RickAndMorty /> },
      { path: "/holidays", element: <Holidays /> },
      { path: "/registo", element: <Signup /> },
      { path: "/loginPage", element: <LoginPage /> },
      { path: "/nao-autorizado", element: <LoginPage /> },
    ]
  }
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}

export default App;