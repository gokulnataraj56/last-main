import { useEffect, useState } from "react";
import { getPatients, deletePatient } from "../services/patientService";

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  return (
    <div>
      <h2>Patients</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.phone}</td>
              <td>
                <button onClick={() => deletePatient(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
