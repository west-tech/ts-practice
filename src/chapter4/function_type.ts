type F = (arg: number) => string;
const xRepeat: F = (num) => "x".repeat(num);

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const arr2 = nums.filter((x) => x % 3 === 0)
console.log(arr2); 

type MyFunc = {
    isUsed?: boolean;
    (arg: number): void,
};

const double: MyFunc = (arg: number) => {
    console.log(arg * 2)
};

double.isUsed = true;
console.log(double.isUsed);
double(1000);


type HasName = {
    name: string;
}
type HasNameAndAge = {
    name: string;
    age: number;
}

const showName = (obj: HasName): void => {
    console.log(obj.name);
}
const g: (obj: HasNameAndAge) => void = showName;

g({ name: "Alice", age: 20 });

type UnaryFunc = (arg: number) => number;
type BinaryFunc = (arg1: number, arg2: number) => number;

const twotimes: UnaryFunc = (arg: number): number => arg * 2;
const add: BinaryFunc = (left, right) => left + right;

const bin: BinaryFunc = twotimes

console.log(bin(10, 100));

