import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import New from "./pages/New";
import Edit from "./pages/Edit";
import Diary from "./pages/Diary";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<New />} />
        <Route path="/diary/:id" element={<Diary />} />
        <Route path="/edit" element={<Edit />} />
      </Routes>

      <div>
        <Link to={"/"}>홈으로 가지</Link><br />
        <Link to={"/new"}>새 일기</Link><br />
        <Link to={"/diary"}>뭐라고 하냐</Link><br />
        <Link to={"/edit"}>수정할까</Link><br />
      </div>
    </div>
  );
}

export default App;
