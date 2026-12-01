//커스텀 훅->사용자 정의 훅
// id로 일기를 불러오고 만약 id에 해당하는 일기가 없으면 경고창 띄우고 home

import { useContext, useEffect, useState } from "react";
import { DiaryStateContext } from "../App";
import { useNavigate } from "react-router-dom";

function useDiary(id) {

    const data = useContext(DiaryStateContext);
    const [diary, setDiary] = useState();
    const navigate = useNavigate();


    useEffect(() =>{
        const matchDiary = data.find((it) => String(it.id) === String(id));
        if (matchDiary) {

            setDiary(matchDiary);
        }else {
            alert("일기가 없네");
            navigate("/",{replace:true});
        }

    },[id]);
    





    return diary;
}

export default useDiary;