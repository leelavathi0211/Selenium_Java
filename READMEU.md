<!-- Learning resources -->
https://www.geeksforgeeks.org/typescript/typescript-tutorial/

# To run direct ts file-->npm install -d tsx   RUN-->npx tsx filename  (The package to execute TypeScript files directly.)
- npm install -g tsx   RUN-->tsx filename //install outside the project folder globally
## Xpaths
- Syntax: basic xpath/axesmethod::tagname
ex.//label[text()='Email']/following-sibling::input

## TS Definition
TypeScript is a statically typed superset of JavaScript that transpiles to JavaScript, making code more reliable and easier to maintain.

- Adds static typing and modern language features.
- Detects errors during development.
- Improves code quality and developer productivity in large automation framework

## Variables

Variables in TypeScript are used to store data. They can be declared using let, const, or var

- var is function-scoped and supports hoisting.Avoid using var in modern TypeScript due to its unpredictable behavior.

- let(Mutable) provides block-level scoping, meaning it is confined to the block (i.e., loop or condition) in which it is declared. It helps prevent redeclaration within the same scope

- const(Immutable) Similar to let in terms of scoping, const is used for variables that should not be reassigned after their initial value. Attempting to reassign a const variable results in a compile-time error.

## Variable scopes
1. Global Scope-var declared outside block as glob var

2. Function scope- var declared inside fun and accessible only in that fun

3. Block Scope- Variables declared using let and const inside a block {}(code loops) are accessible only within that block.

1. What are Type Annotations?

Type annotations tell TypeScript what type of value a variable, function parameter or return value should contain OR explicitly defining type of variable

syntax: let varname: datatype=value;

ex. let a:number=1;

2. Basic Type Annotations

TypeScript type	|   Purpose     |	Example
string	        Text values	        "John"
number	        Numeric values	    25, 10.5
boolean	        True or false	    true
any	            Accepts any type	let a:any="sum";a=10;
unknown	        Accepts any value but requires type checking before use	123
void	        Function returns nothing useful	void
null	        Intentionally empty value	    let city:null=null;
undefined	     Value not assigned	undefined   let cuntry:undefined=undefined;

- any: Disables most type checking.
- unknown: Requires you to verify the type before using the value.
- syntax: function funName():datatype{}

3. Type Inference?

Type of variable is decided at compile time
ex.let amount=100; //type=number-->compiletime

## Arrays in TypeScript

- An array is a collection of multiple values stored in a single variable.
- Arrays-dynamic(values can be added at runtime)

ex.let names: Array<string> = ["Leela", "Priya"];

- let employeeDetails: (string | number)[] = ["Leela",25,"Automation Engineer",2.5];

let testCases: string[] = ["Login", "Signup", "Payment"];

- Add an element at the end-->testCases.push("Logout");

- Remove the last element-->testCases.pop();

- Add an element at the beginning-->testCases.unshift("Registration");

- Remove the first element-->testCases.shift();

- Get array length-->console.log(testCases.length);

- Check whether an element exists-->console.log(testCases.includes("Login"));

## 2. Tuples in TypeScript
A tuple is also a collection of values, but it has a fixed structure. Tuple-static(fixed size,order matters(sequence should be as per datatype))

Unlike arrays, tuples allow you to define:

- Which data type should be present.
- The order of the values.
- How many elements are expected (for a fixed-length tuple)-ex.API response
- let employee: [string, number, boolean] = [25,"Leela",true];

Error: first position expects a string, but you provided a number.


## Enums- a way to define a set of named constants.
To maintain predefined values such as environment names, user roles and application status.

ex.enum TestStatus {
    Passed,
    Failed,
    Skipped,
    Pending
}

let status: TestStatus = TestStatus.Passed;

console.log(status);

- Enums can be numeric,string and heterogenius. The value of enum will depend on the previous value of by default it's 0.




## Union types | 

A Union Type allows a variable to accept more than one data type.

The pipe symbol | is used to define a union.
When a variable or function parameter can accept multiple possible values.This prevents invalid roles from being passed accidentally.

let value: string | number | boolean;

value = "Leela";
value = 25;
value = true;

## ANY – Accept any type of value
When you use any, TypeScript stops checking the type of that variable.

-Imagine you are receiving different types of test data from an API.

## void – Function doesn't return a value
When a function performs an operation but doesn't return anything, we use void.

## never – Function never completes normally
never represents a value that never occurs.

A function can have a never return type when it:Always throws an exception, Runs an infinite loop, Never reaches its normal completion.

- any-->You can give me anything.

- void-->I perform a task but give nothing back.

- never-->I never finish normally.

## Type Assertion
Type assertion means telling TypeScript what type of value you believe a variable contains.

Sometimes TypeScript cannot identify the exact type of a value. You can explicitly tell it the type using type assertion.

Important: Type assertion doesn't change the actual value at runtime. It only tells the TypeScript compiler how to treat that value.

Type Annotation	                | Type Assertion

Defines the type of a variable	| Tells TypeScript how to treat a value

Used during declaration	        | Used when working with an existing value

let name: string	            | let name = value as string

## The for...in loop
The for in loop can be used to iterate over a set of values as in the case of an array or a tuple.

for (var val in list) { 
   //statements 
}

## for...of loop
The for...of loop can be used to iterate through the values of iterables

