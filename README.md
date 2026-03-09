<<<<<<< HEAD
1️⃣ What is the difference between var, let, and const?
ANSWER : 
all three are used to declare variables in JavaScript. var is the old school way and it has some weird scoping issues which is why people stopped using it. let is for variables that you expect to change later on. And const is for values that are gonna stay the same — once you assign it you can't reassign it. In modern JavaScript most people just stick to let and const and forget var even exists.

2️⃣ What is the spread operator (...)?
ANSWER : 
The spread operator is just three dots ... and it basically expands an array or object into individual elements. So instead of manually copying things one by one you can just spread them out. Its really handy when you want to combine arrays, copy objects, or pass array elements as function arguments. Once you understand it you'll realize its used pretty much everywhere in modern JS code.

3️⃣ What is the difference between map(), filter(), and forEach()?
ANSWER : 
All three are used to loop through arrays but they each have a different purpose. forEach just runs a function on each element but doesnt return anything new. map also goes through each element but it returns a brand new array with the transformed values. filter goes through the array and returns a new array but only with the elements that match a certain condition. So the key difference is — forEach is just for doing something, map is for transforming, and filter is for selecting.

4️⃣ What is an arrow function?
ANSWER : 
An arrow function is just a shorter and cleaner syntax for writing functions in JavaScript. Instead of writing the full function keyword you use => which is why its called an arrow function. The behavior is mostly the same as a regular function except arrow functions dont have their own this binding which becomes important when you start working with objects and classes. But at a basic level its just a more modern and compact way to write functions.

5️⃣ What are template literals?
ANSWER : 
Template literals are a cleaner way to write strings in JavaScript. Instead of using single or double quotes you use backticks and then you can directly embed variables or expressions inside the string using ${}. Before template literals people had to manually concatenate strings with + which got messy really fast. Template literals also support multi line strings without any hacks. Its one of those small features that just makes your code so much more readable.