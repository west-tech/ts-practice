const arr1: boolean[] = [false, true];
const arr2: Array<{
    name: string;
}> = [
    { name: "Alice" },
    { name: "Bob"},
];

const arr = [1, 2, 3];
for (const a of arr) {
    console.log(a * 2);
}

const obj = { foo: 123, bar: "Hello" };

const { foo, bar } = obj

const nested = {
    num: 123,
    obj: {
        nestedfoo: "Hello",
        nestedbar: "World"
    }
}

const { num, obj: {nestedfoo}} = nested;

const [first, second] = arr;
const tuple: [string, number] = ["Hello", 123];
const [myName, age] = tuple;

console.log(myName);
console.log(age);

type yama = { kawa?:number };
const yama1: yama = {};
const yama2: yama = { kawa: 123 };

const { kawa = 500 } = yama1;
const { kawa: kawakawa = 500 } = yama1;
console.log(kawa)
console.log(kawakawa)

type NestedObj = {
    num?: {
        foo: string
    }
}
const nestedObj1: NestedObj = {};
const nestedObj2: NestedObj = { num: { foo: "Hello" }};


const { num: { foo: nestedFoo } = { foo: "Default" } } = nestedObj1;
console.log(nestedFoo);


