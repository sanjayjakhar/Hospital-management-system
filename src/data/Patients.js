let patients = [
  {
    id: "123",
    name: "Snajay",
    age: 20,
    address: "Sikar",
    date: new Date().getTime(),
  },
];

export const searchPatients = (query) =>
  patients.filter(
    (patient) => patient.name.includes(query) || patient.address.includes(query)
  );

export const getPatient = (id) => patients.find((patient) => patient.id === id);

export const deletePatient = (id) => {
  patients = patients.filter((patient) => patient.id !== id);
};

export const addPatient = (data) => {
  const newPatient = {
    ...data,
    id: new Date().getTime(),
    date: new Date().getTime(),
  };
  patients.push(newPatient);
};

export const updatePatient = (id, data) => {
  const patient = getPatient(id);
  if (patient) {
    patient.name = data.name || patient.name;
    patient.age = data.age || patient.age;
    patient.address = data.address || patient.address;
  }
};

export const getPatients = () => patients;




const arr  = [1,2,3,4,5]
const double = num*2 ;

const a = arr.map(double)

const numbers = [1, 2, 3, 4];

const doubled = numbers.map(num => num * 2);

console.log(doubled);


