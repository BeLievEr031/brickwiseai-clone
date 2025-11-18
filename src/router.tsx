import { createBrowserRouter } from "react-router-dom";
import Root from "./layouts/Root";
import Home from "./pages/Home";
import ExampleService from "./pages/ExampleService";
import Careers from "./pages/Careers";
import ConsentFlow from "./pages/ConsentFlow";
import JapaneseDemo from "./pages/JapaneseDemo";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermCondition from "./pages/TermCondition";
import CookiesPolicy from "./pages/CookiesPolicy";
import Example from "./pages/Example";
import Auth from "./pages/Auth";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "example-summary",
                element: <ExampleService />
            },
            {
                path: "careers",
                element: <Careers />
            },
            {
                path: "consent-flow",
                element: <ConsentFlow />
            },
            {
                path: "demos/japanese",
                element: <JapaneseDemo />
            },
            {
                path: "privacy-policy",
                element: <PrivacyPolicy />
            },
            {
                path: "terms-conditions",
                element: <TermCondition />
            },
            {
                path: "cookie-policy",
                element: <CookiesPolicy />
            },
            {
                path: "example",
                element: <Example />
            },
            {
                path: "auth",
                element: <Auth />
            },
        ]
    }
])


export default router;