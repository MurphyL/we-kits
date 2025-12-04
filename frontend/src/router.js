import {createHashRouter} from "react-router";

import {Layout} from './views/root.jsx';

import Codec from './views/dsa/codec.jsx';
import Search from './views/misc/search.jsx';

import {JsonDiff, TextDiff} from './views/diff';


export default createHashRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            { path: "/codec", Component: Codec },
            { path: "/search", Component: Search },
            { path: "/diff/json", Component: JsonDiff },
            { path: "/diff/text", Component: TextDiff },
        ]
    },
]);