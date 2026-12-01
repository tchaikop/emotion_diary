import { useNavigate, useParams } from "react-router-dom";
import useDiary from "../hook/useDiary";
import Header from "../component/Header";
import Button from "../component/Button";
import { useContext } from "react";
import { DiaryDispatchContext } from "../App";
import Editor from "../component/Editor";


function Edit() {

    const { id } = useParams();
    const data = useDiary(id);
    const navigate =useNavigate();
    const {onUpdate,onDelete} = useContext(DiaryDispatchContext);

    function onClickDelete() {
        if(window.confirm("삭제할까?")){

                onDelete(id);
        navigate("/",{replace:true});
        }
    }

    function goBack() {
        navigate(-1);
    }

    const onSubmit = (data) => {
  if (window.confirm("일기를 정말 수정할까요?")) {
    const { date, content, emotionId } = data;
    onUpdate(id, date, content, emotionId);
    navigate("/", { replace: true });
  }
};

    if (data) {

return (
<div>
    <Header title={"일기 수정하기"}
    leftChild={<Button text={"뒤로가기"} onClick={goBack} />} 
    rightChild={<Button type={"negative"} text={"삭제하기"} onClick={onClickDelete} />} />
    <Editor initData={data} onSubmit={onSubmit}/>
</div>
);
} else {

return <div>일기를 불러오고 있습니다...</div>;
}


};


    

export default Edit;