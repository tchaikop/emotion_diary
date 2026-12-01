import { useEffect, useState } from "react";
import "./Editor.css";
import { getFormattedDate,emotionList } from "../util";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import EmotionItem from "./EmotionItem";

function Editor({initData, onSubmit }) {
  const navigate = useNavigate();

  // 일기 셋트(일기 객체)
  const [state, setState] = useState({
    date: getFormattedDate(new Date()),
    emotionId: 3,
    content: "",
  });

  function handleChangeDate(e) {
    setState({
      ...state,
      date: e.target.value,
    });
  }

  function handleChangeContent(e) {
    setState({
      ...state,
      content: e.target.value,
    });
  }

  function handleSubmit() {
    onSubmit(state);
  }

  function handleOnGoBack() {
    navigate(-1); //뒤로 가기 한 페이지
  }

  useEffect(()=>{
    if (initData) {
      setState({
        ...initData,

        date: getFormattedDate(new Date(parseInt(initData.date)))
      }
    );
  }
  }, [initData]);

  function handleChangeEmotion(emotionId) {
        setState({
      ...state,
     emotionId : emotionId
    });
  }

  return (
    <div className="Editor">
      <div className="Editor_section">
        <h4>오늘의 날짜</h4>
        <div className="input_wrapper">
          <input type="date" value={state.date} onChange={handleChangeDate} />
        </div>
      </div>

      <div className="Editor_section">
        <h4>오늘의 감정</h4>
        <div className="input_wrapper emotion_list_wrapper">

            {emotionList.map((item)=>(
                   
             <EmotionItem key={item.id} {...item} onClick={handleChangeEmotion} isSelected={item.id === state.emotionId} />
            )
             )}
            </div>
        </div>


          <div className="Editor_section">
        <h4>오늘의 일기</h4>
        <div className="input_wrapper">
          <textarea
            placeholder="오늘은 어때?"
            value={state.content}
            onChange={handleChangeContent}
          />
        </div>
      </div>
      <div className="Editor_section bottom_section">
        <Button text={"취소하기"} onClick={handleOnGoBack} />
        <Button text={"작성완료"} type={"positive"} onClick={handleSubmit} />
        
      </div>
    </div>
  );
}

export default Editor;
