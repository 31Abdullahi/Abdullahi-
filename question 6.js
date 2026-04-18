 const myProfile = {
  name: "Qosim",
  age: 16,
  country: "Nigeria",
  hobby: "coding"
};

function displayProfile(person) {
  console.log(`'My name is ${person.name}, I am ${person.age} years old, I live in ${person.country}, and I enjoy ${person.hobby}'.`);
}

displayProfile(myProfile);