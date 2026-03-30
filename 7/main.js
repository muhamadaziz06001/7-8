class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  print() {
    console.log(`Name: ${this.name}`);
    console.log(`Surname: ${this.surname}`);
  }
}

class User extends Person {
  #password; 

  constructor(name, surname, password) {
    super(name, surname);
    this.#password = password;
  }

  print() {
    const input = prompt("Enter password:");

    if (input === this.#password) {
      super.print();
    } else {
      console.log("Wrong password!");
    }
  }
}


const user = new User("John", "Doe", "1234");
user.print();