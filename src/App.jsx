import './App.css'
import {useState} from "react";

function App() {

    let [contentTitle, setContenttitle] = useState(['가 - 글 제목 예시 0', '다 - 글 제목 예시 1', '나 - 글 제목 예시 2']);
    let [thumbsUp, setThumbsUp] = useState([0,0,0]);
    let [modal, setModal] = useState(false);
    let [title, setTitle2] = useState(0);
    let [inputValue, setInputvalue] = useState('');

  return (
      <div className="App">

          <div className="black-nav">
              <h4 style={ {color : 'red', fontSize : '26px'} }>블로그</h4>
          </div>

          <button onClick={()=>{
              let copy2 = [...contentTitle];
              copy2.sort();
              setContenttitle(copy2);
          }}>가나다순정렬</button>

          <button onClick={ ()=>{
              let copy = [...contentTitle];
              copy[0] = '라 - 글 제목 예시 수정';
              setContenttitle(copy);
          } }>글수정</button>

          {
              // 중괄호 안에선 for, if같은 문법 사용 불가능
              contentTitle.map(function(a, i){
                  return (<div className="list" key={i}>
                            <h4 onClick={()=>{ setModal(!modal);} }> { contentTitle[i] }
                                <span onClick={ ()=>{let copy3 = [...thumbsUp];
                                    copy3[i] = copy3[i] + 1;
                                    setThumbsUp(copy3);}}>👍</span> { thumbsUp[i] }</h4>
                            <p>9월 12일 작성</p>
                            <button onClick={()=>{
                                let copy = [...contentTitle];
                                copy.splice(i, 1);
                                setContenttitle(copy);
                            }}>삭제</button>
                        </div>)
              })
          }

          <input onChange={(e)=>{setInputvalue(e.target.value); console.log(inputValue)}}/>
          <button onClick={()=>{
              let copy = [...contentTitle];
              copy.unshift(inputValue);
              setContenttitle(copy);
          }}>글 발행</button>

          <button onClick={()=>{ setTitle2(0)} }>글제목0</button>
          <button onClick={()=>{ setTitle2(1)} }>글제목1</button>
          <button onClick={()=>{ setTitle2(2)} }>글제목2</button>

          {
              modal == true ? <Modal title={title} contentTitle={contentTitle}/> : null
          }

      </div>
  )
}

function Modal(props) {
    return (
        <div className="modal">
            <h4>{props.contentTitle[props.title]}</h4>
            <p>날짜</p>
            <p>상세내용</p>
            <button>글수정</button>
        </div>
    )
}



export default App
