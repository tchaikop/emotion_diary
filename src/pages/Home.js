import { useContext, useEffect, useState } from "react";
import Button from "../component/Button";
import Editor from "../component/Editor";
import Header from "../component/Header";
import { DiaryStateContext } from "../App";
import { getMonthRangeByDate } from "../util";
import DiaryList from "../component/DiaryList";

function Home() {

const [pivotDate, setPivotDate] = useState(new Date());
const data = useContext(DiaryStateContext);
const [filteredData, setFilteredData] = useState([]);

useEffect(()=>{
  if (data.length >= 1) {
    const { beginTimeStamp, endTimeStamp } = getMonthRangeByDate(pivotDate);
    setFilteredData(
      data.filter(
        (it) => beginTimeStamp <= it.date && it.date <= endTimeStamp
      )
    );
  }else {
    setFilteredData([]);
  }  
},[data, pivotDate]);


function onIncreaseMonth() {
setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
}
function onDecreaseMonth() {
  setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
}
  return (
    <div>
      <Header
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`}

        leftChild={ <Button text={"◀"} onClick={onDecreaseMonth} />  }

        rightChild={ <Button text={"▶"}  onClick={onIncreaseMonth} /> } />

       <DiaryList data={filteredData} />
    </div>
  );
}

export default Home;
