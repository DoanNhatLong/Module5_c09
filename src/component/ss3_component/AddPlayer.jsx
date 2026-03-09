import React, {useRef, useState} from "react";

function AddPlayer({onAdd}){
    const [addForm, setAddForm] = useState(false);
    const nameRef=useRef(null);
    const codeRef=useRef(null);
    const dateRef=useRef(null);
    const valueRef=useRef(null);
    const positionRef=useRef(null);

    const handleSubmit = (e)=>{
        e.preventDefault();
        const newPlayer = {
            code : codeRef.current.value,
            name : nameRef.current.value,
            date : dateRef.current.value,
            value : valueRef.current.value,
            position : positionRef.current.value

        };
        onAdd(newPlayer);
        setAddForm(false);
    }

    return (
       <div className="container">
           <button className="btn btn-success"
                   onClick={()=>setAddForm(true)}
           > Thêm mới</button>
           {addForm &&
           <form onSubmit={handleSubmit}>
               <div>
                   <input ref={codeRef} placeholder="Nhập mã"/>
               </div>
               <div>
                   <input ref={nameRef} placeholder="Nhập tên"/>
               </div>
               <div>
                   <input ref={dateRef} placeholder="Nhập ngày sinh"/>
               </div>
               <div>
                   <input ref={valueRef} placeholder="Nhập giá trị"/>
               </div>
               <div>
                   <input ref={positionRef} placeholder="Nhập vị trí"/>
               </div>
               <button type="submit">Add</button>

               <button
                   type="button"
                   onClick={() => setAddForm(false)}
               >
                   Cancel
               </button>
           </form>
           }
       </div>
    )
}
export default AddPlayer