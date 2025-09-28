const propName = "Nishi"
const obj = {
    foo: 123,
    bar: "Hello World",
    "foo bar": -500,
    [propName]: "Hello, Nishi"
};

console.log(obj.foo);
console.log(obj.bar);
console.log(obj["foo bar"]);
console.log(obj.Nishi);

const obj2 = {
    ...obj,
    foo: 456,
}

console.log(obj2);