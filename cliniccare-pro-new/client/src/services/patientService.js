const API_URL = "http://127.0.0.1:5000/api/patients";

export const getPatients = async () => {
  const res = await fetch(API_URL);
  return res.json();
};
