import { useNavigate, useParams } from "react-router-dom";
import Button from "../component/Button";
import Header from "../component/Header";
import Viewer from "../component/Viewer";

import useDiary from "../hook/useDiary";
import { getFormattedDate } from "../util";
function Diary() {
  const { id } = useParams(); //useParams 선언  {id:'3'}으로 저장

  const data = useDiary(id);

  const navigate = useNavigate();

  function goBack() {
    navigate(-1);
  }
  function goEdit() {
    navigate(`/edit/${id}`);
  }

  if(data) {
    const {date, emotionId, content} = data;
    const title = `${getFormattedDate(new Date(Number(date)))}기록`;
  

  return (
    <div>
      <Header
        title={title}
        leftChild={<Button text={"◀뒤로가기"} onClick={goBack} />}
        rightChild={<Button text={"수정하기"} onClick={goEdit} />} />
      <Viewer emotionId={emotionId} content={content} />
    </div>
    );
  }else {
    return <div>일기를 불러오는 중입니다...</div>;
  }
  
}

export default Diary;
