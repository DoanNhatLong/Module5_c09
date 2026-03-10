import {ErrorMessage, Field, Form, Formik} from "formik";
import {useNavigate} from "react-router-dom";
import * as Yup from "yup";



function AddComponent({onAdd,players}) {
    const navigate = useNavigate()
    const PlayerSchema = Yup.object({
        id: Yup.number()
            .required("Không được để trống")
            .test("unique-id", "ID đã tồn tại", function(value) {
            return !players.some(p => p.id === value)
        }),


        code: Yup.string()
            .matches(/^PE-\d{3}$/, "Code phải có dạng PE-XXX")
            .required("Không được để trống"),

        name: Yup.string()
            .required("Không được để trống"),

        date: Yup.string()
            .required("Không được để trống"),

        value: Yup.number()
            .required("Không được để trống"),

        position: Yup.string()
            .required("Không được để trống")
    })
    return (
        <div className="container">
            <Formik
                initialValues={{
                    id: "",
                    code: "",
                    name: "",
                    date: "",
                    value: "",
                    position: ""
                }}
                validationSchema={PlayerSchema}
                onSubmit={(values) => {
                    onAdd(values);
                    navigate("/")
                }}>
                <Form>
                    <div>
                        <Field name="id" placeholder="Nhập id"></Field>
                        <ErrorMessage name="id" component="div" className="text-danger"/>
                    </div>
                    <div>
                        <Field name="code" placeholder="Nhập code"></Field>
                        <ErrorMessage name="code" component="div" className="text-danger"/>
                    </div>
                    <div>
                        <Field name="name" placeholder="Nhập name"></Field>
                        <ErrorMessage name="name" component="div" className="text-danger"/>
                    </div>
                    <div>
                        <Field name="date" placeholder="Nhập date"></Field>
                        <ErrorMessage name="date" component="div" className="text-danger"/>
                    </div>
                    <div>
                        <Field name="value" placeholder="Nhập value"></Field>
                        <ErrorMessage name="value" component="div" className="text-danger"/>
                    </div>
                    <div>
                        <Field name="position" placeholder="Nhập position"></Field>
                        <ErrorMessage name="position" component="div" className="text-danger"/>
                    </div>
                    <button type="submit" className="btn btn-success"> Thêm mới</button>
                </Form>
            </Formik>

        </div>
    )
}

export default AddComponent;