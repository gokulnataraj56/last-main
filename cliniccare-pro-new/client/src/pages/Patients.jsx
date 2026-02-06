import { useEffect, useState } from "react";
import { getPatients } from "../services/patientService";

const Patients = () => {
    const [patients, setPatients] = useState([]);

    useEffect(() => {
        getPatients().then((data) => {
            console.log("API DATA 👉", data);
            setPatients(data);
        });
    }, []);


    return (
        <div style={{ padding: "20px" }}>
            <h2>Patients</h2>

            {patients.length === 0 ? (
                <p>No patients found</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients
                            .filter(p => p.name)   // 🔥 filter junk records
                            .map((p) => (
                                <tr key={p._id}>
                                    <td>{p.name}</td>
                                    <td>{p.age}</td>
                                    <td>{p.gender}</td>
                                    <td>{p.phone}</td>
                                </tr>
                            ))}

                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Patients;
