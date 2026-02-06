export const getPatients = async () => {
  const res = await fetch("http://localhost:5000/api/patients");
  return res.json();
};

export const deletePatient = async (id) => {
  await fetch(`http://localhost:5000/api/patients/${id}`, {
    method: "DELETE"
  });
};
