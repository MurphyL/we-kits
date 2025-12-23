import { createHashRouter, Navigate } from "react-router";

import RootLayout from "./components/layouts/root-layout/index.jsx";

import JSONView from "./components/json_view.jsx";

import Codec from "./views/dsa/codec.jsx";
import ApplyExecution from "./views/drm/apply_execution.jsx";

import Search from "./views/misc/search.jsx";

import JSONDiff from "./views/diff/json_diff.jsx";
import TextDiff from "./views/diff/text_diff.jsx";

import HttpStatus from "./views/http/status_codes.jsx";

function Home() {
  return <Navigate to="/http/status" />;
}

export default createHashRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "/codec", Component: Codec },
      { path: "/search", Component: Search },
      { path: "/dsa", Component: JSONView },
      { path: "/drm/execute", Component: ApplyExecution },
      { path: "/http/status", Component: HttpStatus },
      { path: "/diff/json", Component: JSONDiff },
      { path: "/diff/text", Component: TextDiff },
    ],
  },
]);
