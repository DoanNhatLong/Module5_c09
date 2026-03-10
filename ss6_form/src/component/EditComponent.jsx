import {useLocation} from "react-router-dom";
import {ErrorMessage, Field, Form, Formik} from "formik";
import * as Yup from "yup";
import {useNavigate} from "react-router-dom";

function EditComponent(){
    const navigate = useNavigate();
    const {state : player} =useLocation()
    const PlayerSchema = Yup.object({
        code: Yup.string()
            .matches(/^PE-\d{3}$/, "Code phải có dạng PE-XXX")
            .required("Không được để trống"),

        name: Yup.string()
            .required("Không được để trống"),

        date: Yup.date()
            .required("Không được để trống"),

        value: Yup.number()
            .required("Không được để trống"),

        position: Yup.string()
            .required("Không được để trống")
    })

    return(
        <div className="container">
            <div>
                <input value={player.id} readOnly className="form-control bg-light"/>
                <input value={player.name} className="form-control" />
                <input value={player.code} className="form-control"  />
                <input value={player.value} className="form-control"  />
                <input value={player.position} className="form-control"  />
                <input value={player.date} className="form-control"  />
            </div>
            <button> Save</button>
        </div>

    )
}

export default EditComponent