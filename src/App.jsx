import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

import MainGoal from "./components/MainGoal";
import Card from "./components/Card";
import { goals, userData, cGoalsData } from "./data/ourData";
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

const routes = createBrowserRouter([
  {
    path: "/", element: <FrontOffice />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CourseList /> },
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

    ]
  }
]);

function App() {
  const [count, setCount] = useState(0);

  return <RouterProvider router={routes} />;
  // return (
  //   <>

  //     <MainGoal goal={goals[0]} />
  //     <MainGoal goal={goals[1]} />
  //     <MainGoal goal={goals[2]} />

  //     <section id="center">
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         <h1>Vamos começar React em SD</h1>
  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((prev) => prev + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>

  //     <div className="ticks"></div>

  //     <section id="next-steps">
  //       <Card {...userData} age={40} />
  //       <Card firstName="Bruno" title="Coordenador" />
  //       <Card firstName="António" title="Formador" />
  //     </section>

  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //   </>
  // );
}

export default App;