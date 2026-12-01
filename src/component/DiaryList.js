import "./DiaryList.css";
import Button from "./Button";
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import DiaryItem from "./DiaryItem";

const sortOptionList = [

{value:"latest",name:"최신순"},
{value:"oldest",name:"오래된 순"},

];

function DiaryList({data}) {

    const[sortType,setsortType] = useState("latest");
    const navigate = useNavigate();
    const [sortedData, setSortedData] = useState([]);

useEffect(()=>{
    const compare = (a, b) => {
        if (sortType !== "latest") {
            return Number(b.date) - Number(a.date);  //내림차순 정렬
        } else {
            return Number(a.date) - Number(b.date);  //오름 차순 정렬
    }
    };
    const copyList = JSON.parse(JSON.stringify(data)); //일기 배열과 같은 배열을 복사해서 복사본 생성
    copyList.sort(compare);
    setSortedData(copyList);

},[data, sortType]);


    function onChangeSortType(e) {
        setsortType(e.target.value);
    }

    function onClickNew() {
        navigate("/new");
    }

    return(
        <div className="DiaryList">
                <div className="menu_wrapper">

                    <div className="left_col">
                        <select onChange={onChangeSortType} value={sortType}>
            {sortOptionList.map((item, idx) => (
            <option key={idx} value={item.value}>
                {item.name}
                </option>
                        ))}



                        </select>
                    </div>
                    <div className="right_col">

                        <Button type={"positive"} text={"일기쓰기"} onClick={onClickNew}/>
                    </div>
                </div>
                <div className="list_wrapper">
                        {sortedData.map((item)=>(
                            <DiaryItem key={item.id} {...item}/>
                        )
                        )
                        }


                </div>


        </div>
    );
}

export default DiaryList;