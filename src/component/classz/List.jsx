import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
class List extends React.Component{

    constructor(prop) {
        super(prop);
        this.state={
            students : []
        }
    }

    componentDidMount() {
        this.setState((prev)=>({
            ...prev,
            students : this.props.students
        }))
    }

    deleteStudent = (id) => {
        this.setState({
            students: this.state.students.filter(s => s.id !== id)
        });
    }

    render() {
        const {students}=this.state;
        return (

            <div className="container">
                <table>
                    <thead>
                    <tr>
                        <th>STT</th>
                        <th>Name</th>
                        <th>Score</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {students.map((student, index) => (
                        <tr key={student.id}>
                            <td>{index + 1}</td>
                            <td>{student.name}</td>
                            <td>{student.score}</td>
                            <td>
                                <button className="btn btn-danger"
                                onClick={()=>this.deleteStudent(student.id)}
                                >
                                    Xóa
                                </button>

                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>

        );
    }

}

export default List;