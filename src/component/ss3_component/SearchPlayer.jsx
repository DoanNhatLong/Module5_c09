import {useRef} from "react";

function SearchPlayer(props){
    const inputRef=useRef(null)
    const handleClick = ()=>{
        props.onSearch(inputRef.current.value)
    }
    return(
        <div>
            <input ref={inputRef} placeholder="Nhập tên"/>
            <button className="btn btn-primary"
                    onClick={handleClick}
            >
                Tìm kiếm
            </button>
        </div>
    )
}

export default SearchPlayer