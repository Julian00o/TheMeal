import { createBrowserRouter } from "react-router-dom";
import Layout from './Components/Layout/Layout';
import Home from './Pages/Home';
import About from './Pages/About';
import Search from './Pages/Search';
import Info from './Pages/info';
import Country from './Pages/Country';
import Letters from './Pages/Letters';

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />,
            },   
            {
                path: "about",
                element: <About />,
            },
            {
                path: "search/:title",
                element: <Search />,
            },
            {
                path: "info/:id",
                element: <Info />,
            },
            {
                path: "country/:text",
                element: <Country />,
            },
            {
                path: "letters/:text",
                element: <Letters />,
            }
        ],
    },
]);

export default myRouter;
