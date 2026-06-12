// console.log(history);
// history.forward();
// history.back(1);

const people = [
  { id: 1, name: "Alice", age: 22, role: "Developer", city: "Bengaluru", salary: 55000, email: "alice@mail.com", married: false },
  { id: 2, name: "Bob", age: 30, role: "Designer", city: "Chennai", salary: 48000, email: "bob@mail.net", married: true },
  { id: 3, name: "Charlie", age: 28, role: "Manager", city: "Mumbai", salary: 75000, email: "charlie@mail.com", married: false },
  { id: 4, name: "David", age: 35, role: "Developer", city: "Delhi", salary: 62000, email: "david@mail.org", married: true },
  { id: 5, name: "Emma", age: 26, role: "Developer", city: "Bengaluru", salary: 59000, email: "emma@mail.com", married: false },
  { id: 6, name: "Fiona", age: 31, role: "Designer", city: "Hyderabad", salary: 50000, email: "fiona@mail.net", married: true },
  { id: 7, name: "George", age: 29, role: "Manager", city: "Chennai", salary: 78000, email: "george@mail.com", married: true },
  { id: 8, name: "Hannah", age: 24, role: "Developer", city: "Mumbai", salary: 57000, email: "hannah@mail.com", married: false },
  { id: 9, name: "Irene", age: 27, role: "Designer", city: "Bengaluru", salary: 51000, email: "irene@mail.com", married: false },
  { id: 10, name: "Jack", age: 33, role: "Manager", city: "Delhi", salary: 80000, email: "jack@mail.org", married: true }
];

// Filter all people whose role is “Developer”.
   let res=people.filter((el)=>{
        return el.role=="Developer";
   })
   console.log(res);

// Get an array of all names.
   let res1=people.map((el)=>{
    return el.name;
   })
   console.log(res1);

// Calculate the total salary of all people.
   let res2=people.reduce((acc,el)=>{
    return acc+el.salary;
   },acc=0)
   console.log(res2);

// Check if any person has a salary above 75,000.
 let res3=people.some((el)=>{
    return el.salary>75000;
 })
 console.log(res3);

// Get all people living in “Bengaluru”.
let res4=people.filter((el)=>{
    return el.city== 'Bengaluru';
})
console.log(res4);

// Determine whether any person is from “Hyderabad”.
  let res5=people.some((el)=>{
    return el.city=='Hyderabad';
  })
  console.log(res5);

// Find the average age of all people.
  let res6=people.reduce((acc,el)=>{
    return 
  },0)

// Filter all unmarried people.
let res7=people.filter((el)=>{
    return el.married!=true;//!el.married
})
console.log(res7);

// Get an array of email addresses.
let res8=people.map((el)=>{
    return el.email;
})
console.log(res8);

// Check if any email ends with “.org”.

// Create an array of cities only.

// Get people with salary greater than 60,000.

// Check if all people are older than 20.

// Find the highest salary in the list.

// Get an array of strings like "name:role" for each person.

// Check if any person’s name starts with “A”.

// See if any Manager is unmarried.

// Create an object where keys are cities and values are how many people live there.

// Map to an array showing roles in uppercase.

// Get all Designers whose age is below 30.

// Count how many are married and not married.

// Check if all Designers have a salary above 45,000.

// See whether everyone has an email property.

// Filter people who live in either “Chennai” or “Delhi”.

// Check if all Developers are unmarried.