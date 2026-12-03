import { Routes, Route } from "react-router-dom";
import "./App.css";
import axios from "axios";

import Home from "./pages/Home";
import New from "./pages/New";
import Edit from "./pages/Edit";
import Diary from "./pages/Diary";
import React, { useEffect, useReducer, useState } from "react";

const API_URL = "http://localhost:8080/api/diary";

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return action.data;

    case "CREATE":
      return [action.data, ...state];

    case "UPDATE":
      return state.map((item) =>
        String(item.id) === String(action.data.id) ? { ...action.data } : item
      );

    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.targetId)
      );

    default:
      return state;
  }
}

export const DiaryStateContext = React.createContext();
export const DiaryDispatchContext = React.createContext();

function App() {
  const [data, dispatch] = useReducer(reducer, []);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // 1. 초기 데이터 조회 (GET)
  useEffect(() => { 
    axios                   
      .get(API_URL)
      .then((res) => {
        const formattedData = res.data
          .map((item) => ({                
            ...item,
            emotionId: Number(item.emotionId),
          }))
          .sort((a, b) => Number(b.id) - Number(a.id));

        dispatch({
          type: "INIT",
          data: formattedData,
        });
        setIsDataLoaded(true);
      })
      .catch((err) => {
        console.error("일기 목록 불러오기 실패:", err);
        setIsDataLoaded(true);
      });
  }, []);  

  // 2. 새 일기 생성 (POST)
  async function onCreate(date, content, emotionId) {
    try {
      const res = await axios.post(API_URL, {
        date: new Date(date).getTime(),
        content,
        emotionId: String(emotionId),
      });

      dispatch({
        type: "CREATE",
        data: {
          ...res.data,
          emotionId: Number(res.data.emotionId),
        },
      });
    } catch (err) {
      console.error("일기 등록 실패:", err);
    }
  }

  // 3. 기존 일기 수정 (PUT)  
  async function onUpdate(targetId, date, content, emotionId) {
    try {
      const res = await axios.put(`${API_URL}/${targetId}`, {
        date: new Date(date).getTime(),  
        content,
        emotionId: String(emotionId),
      });

      dispatch({
        type: "UPDATE",
        data: {
          ...res.data,
          emotionId: Number(res.data.emotionId),
        },
      });
    } catch (err) {
      console.error("일기 수정 실패:", err);
    }
  }

  // 4. 일기 삭제 (DELETE)
  async function onDelete(targetId) {
    try {
      await axios.delete(`${API_URL}/${targetId}`);
      dispatch({
        type: "DELETE",
        targetId,
      });
    } catch (err) {
      console.error("일기 삭제 실패:", err);
    }
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다...</div>;
  } else {
    return (
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider
          value={{
            onCreate,
            onUpdate,
            onDelete,
          }}
        >
          <div className="App">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/new" element={<New />} />
              <Route path="/diary/:id" element={<Diary />} />
              <Route path="/edit/:id" element={<Edit />} />
            </Routes>
          </div>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    );
  }
}

export default App;