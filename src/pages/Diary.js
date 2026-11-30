import { useParams } from "react-router-dom";

function Diary() {

    const{id} = useParams();  //useParams 선언  {id:'3'}으로 저장
    console.log(id);


  return (
  
  <div>
    
    Diary Page
    <h3>{id}번 일기</h3>


  </div>
  );
}

export default Diary;
