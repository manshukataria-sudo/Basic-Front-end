class CreateUser {
  #age; // we have to decalare the private property outside the class
  #species = "homosapiens"; // static private property of class
  hi = "Hello world"; // public field, attached to every object
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.#age = age;
  }

  /* 
  Private Method is declared
  */
  #sayHi() {
    return "Hello world";
  }
  get_yob() {
    console.log(this.#species);
    return new Date().getFullYear() - this.#age;
  }
  get_fullName() {
    return this.firstName + " " + this.lastName;
  }
}

const user1 = new CreateUser("manshu", "kataria", 21);
const user2 = new CreateUser("ansh", "kataria", 19);

/* 
We are able to change the properties of objects as these are not private.
*/

/*
console.log(user1.age);
user1.age = 100;
console.log(user1);
console.log(user2); 
*/

/* 
To make properties private we use #property
*/

console.log(user1.age);
// console.log(user1.#age)                      // returns error as it's a private property

console.log(user1.get_yob());
console.log(user1.hi);
console.log(user2);

console.log();
