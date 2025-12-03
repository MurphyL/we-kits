import {createHashRouter} from "react-router";

import Home from './views/home.jsx';
import Codec from './views/dsa/codec.jsx';
import Search from './views/misc/search.jsx';

export default createHashRouter([
    { path: "/", Component: Home },
    { path: "/codec", Component: Codec },
    { path: "/search", Component: Search },
]);