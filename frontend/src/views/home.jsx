import {Link} from "react-router";

function App() {
    return (
        <div id="App">
            <Link to="/codec">编码与解码</Link>
            <Link to="/search">搜索</Link>
            <Link to="/diff/text">文本对比</Link>
            <Link to="/diff/json">JSON对比</Link>
        </div>
    );
}

export default App;
