 
const students = [
  { name: 'Алексей', grade: 85, isActive: true },
  { name: 'Мария', grade: 92, isActive: false },
  { name: 'Иван', grade: 78, isActive: true },
  { name: 'Ольга', grade: 95, isActive: true },
  { name: 'Сергей', grade: 62, isActive: false },
  { name: 'Анна', grade: 88, isActive: true },
];

 const StudentName = students.map(students => students.name)
console.log(StudentName);
 
const activeStudents = students.filter(students => students.isActive === true)
console.log(activeStudents);
 
const topStudent = students.find(students => students.grade>90)
console.log(topStudent);

students.forEach(student => {
  console.log(`Студент ${student.name} имеет оценку ${student.grade}`);
});
 
const hasInactive = students.some(student => !student.isActive);
console.log(hasInactive) 

const allActivePass = students
   .filter(student => student.isActive)
   .every(student => student.grade > 70);
console.log(allActivePass)
 
const namesOfActiveStudents = students
  .filter(student => student.isActive)
  .map(student => student.name);
  console.log(namesOfActiveStudents)

  const numbers = [10, 20, 30, 40, 50];
   const sum =  numbers.reduce((total, numbers) => total + numbers, 0)
  console.log(sum)
 
const orders = [
  { product: 'Книга', price: 350 },
  { product: 'Флешка', price: 800 },
  { product: 'Блокнот', price: 150 },];

   totalPrice = orders.reduce((total, orders) => total + orders.price, 0)
console.log(totalPrice)



//Информация с видео(для себя)==================================
// const people = [
//     { name: 'Владилен', age: 25, budget: 40000 },
//     { name: 'Елена', age: 17, budget: 3400 },
//     { name: 'Игорь', age: 49, budget: 50000 },
//     { name: 'Михаил', age: 15, budget: 1800 },
//     { name: 'Василиса', age: 24, budget: 25000 },
//     { name: 'Виктория', age: 38, budget: 2300 }
// ];

// ForEach
// people.forEach(function(person, index,peArr)
// {
//  console.log(index);
//  })
//  people.forEach(person => console.log(person)
//  )

// Map
// newInt = people.map(person => {
//     return person;
// })
// console.log(newInt);

// Filter
//  const adults = people.filter(person => person.age>=18)
//  console.log(adults);
 
// Reduce
// const amount = people.reduce((total, person) => total + person.budget,0)
// console.log(amount);

// Find
// const igor = people.find(person => person.name === 'Игорь')
// console.log(igor);

// FindIndex
//  const igorIndex = people.findIndex(person => person.name === 'Игорь')
// console.log(igorIndex);
  //==========================================================================
//   const amount = people
//   .filter(person => person.budget>3000)
//   .map(person => {
//     return {
//         info: `${person.name} (${person.age})`,
//         budget: person.budget
//     }
//   })
//  .reduce((total, person) => total + person.budget, 0)
//   console.log(amount);
  