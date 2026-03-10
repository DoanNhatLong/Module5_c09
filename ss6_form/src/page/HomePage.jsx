import {Link} from "react-router-dom";

function HomePage(){
    return(
        <>
            <div className="container">
                <p> Đây là trang home</p>
                <Link to={"/player"}>Quản lý player</Link>
            </div>
        </>
    )
}

export default HomePage