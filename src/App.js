import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import New from "./pages/New";
import Edit from "./pages/Edit";
import Diary from "./pages/Diary";
import React, { useEffect, useReducer, useRef, useState } from "react";

function reducer(state, action){
  switch (action.type) {
    case "CREATE":
      return[action.data, ...state];

       case "UPDATE": {
      return  state.map((item)=>
          String(item.id) === String(action.data.id) ? {...action.data} : item
        
        );
    }  

    case "DELETE" : {
      return  state.filter((item)=>

           String(item.id) !== String(action.targetId)

    );

    }

    case "INIT":
      return action.data;

    default:
      return state;

     }

}

  const mockData = [
{
id: "mock1",
date: new Date().getTime() -1,
content: "mock1",
emotionId: 1,
},
{

id: "mock2",
date: new Date().getTime()-2,
content: "mock2",
emotionId: 2,
},
{
id: "mock3",
date: new Date().getTime()-3,
content: "mock3",
emotionId: 3,
}
  ];

  export const DiaryStateContext = React.createContext();
 export const DiaryDispatchContext = React.createContext();


function App() {


  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(0);  // 일기의 id값
  const [isDataLoaded, setIsDataLoaded] = useState(false);





  useEffect(()=>{
    dispatch({
      type:"INIT",
      data:mockData

    }


    );

    setIsDataLoaded(true);
  },[] );

  function onCreate(date,content, emotionId) {
    dispatch({
        type:"CREATE",
        data: {
          id:idRef.current,
          date: new Date(date).getTime(),
          emotionId,
          content,

        }
    }

    );
    idRef.current += 1;

  }

  function onUpdate(targetId, date,content, emotionId) {
      dispatch({
        type:"UPDATE",
        data: {
          id:targetId,
          date: new Date(date).getTime(),
          emotionId,
          content,

        }
    }

    );

  }

  
function onDelete(targetId) {
  dispatch({
    type: "DELETE",
    targetId,
});

}


if(!isDataLoaded) {
  return <div>데이터를 불러오는 중입니다...</div>
}else {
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
