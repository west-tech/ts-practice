const obj = {
    double(num: number): number {
        return num * 2
    },
}

console.log(obj.double(123));

const sum = (...args: number[]): number => {
    let result = 0;
    for (const num of args) {
        result += num;
    }
    return result;
}

const nums = [1, 2, 3, 4, 5];

console.log(sum(...nums));

const toLowerOrUpper = (str: string, upper: boolean = false): string => {
    return upper ? str.toUpperCase() : str.toLowerCase();
}

type User = { name: string, age: number };
const getName = (u: User): string => u.name;
const users: User[] = [
    { name: "Alice", age: 20 },
    { name: "Bob", age: 25 },
];

const names1 = users.map(getName);
console.log(names1);

const names2 = users.map((u: User): string => u.name);
console.log(names2)