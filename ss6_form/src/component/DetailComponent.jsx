import {Link, useLocation} from "react-router-dom";

function DetailComponent(){
    const {state : player} = useLocation()

    return(
        <div className="container">
            <p>{player.name}</p>
            <p>{player.code}</p>
            <p>{player.value}</p>
            <p>{player.position}</p>
            <Link to={"/"}> Back </Link>
        </div>
    )
}

export default DetailComponent