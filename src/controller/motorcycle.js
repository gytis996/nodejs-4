let motorcycles = [
  { id: "m1", brand: "Yamaha", model: "MT-07", year: 2023 },
  { id: "m2", brand: "Honda", model: "CBR 650R", year: 2022 },
  { id: "m3", brand: "Kawasaki", model: "Ninja 400", year: 2021 },
  { id: "m4", brand: "BMW", model: "S1000RR", year: 2024 },
  { id: "m5", brand: "Ducati", model: "Panigale V4", year: 2023 },
  { id: "m6", brand: "Suzuki", model: "GSX-R750", year: 2020 },
  { id: "m7", brand: "KTM", model: "Duke 790", year: 2021 },
  { id: "m8", brand: "Harley-Davidson", model: "Iron 883", year: 2019 },
  { id: "m9", brand: "Triumph", model: "Street Triple", year: 2022 },
  { id: "m10", brand: "Aprilia", model: "RS 660", year: 2023 },
];

export const getAllMotorcycles = (req, res) => {
  return res.json({ motorcycles: motorcycles });
};

export const getMotorcycleById = (req, res) => {
  const { id } = req.params;

  const motorcycle = motorcycles.find((m) => m.id === id);

  return res.json({ motorcycle: motorcycle });
};

export const createMotorcycle = (req, res) => {
  const motorcycle = req.body;
  motorcycles.push(motorcycle);

  return res.status(201).json({ motorcycle: motorcycle });
};

export const updateMotorcycleById = (req, res) => {
  const id = req.params;
  const updateData = req.body;

  const idx = motorcycles.findIndex((m) => {
    return m.id === id;
  });

  motorcycles[idx] = { ...motorcycles[idx], ...updateData };
  return res.status(200).json({ motorcycle: motorcycles[idx] });
};

export const deleteMotorcycleById = (req, res) => {
  const { id } = req.params;

  const deletedMotorcycle = motorcycles.find((m) => {
    return m.id === id;
  });

  const remainingMotorcycles = motorcycles.filter((m) => {
    return m.id !== id;
  });

  motorcycles = remainingMotorcycles;

  return res.status(200).json({ motorcycle: deletedMotorcycle });
};
