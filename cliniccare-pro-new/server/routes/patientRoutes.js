router.post("/", async (req, res) => {
  console.log("REQ BODY 👉", req.body);

  const { name, age, gender, phone } = req.body;

  const patient = await Patient.create({
    name,
    age,
    gender,
    phone
  });

  res.status(201).json(patient);
});
