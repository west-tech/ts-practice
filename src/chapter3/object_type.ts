const obj: FooBarObj = {
    foo: 123,
    bar: "Hello World",
}

type FooBarObj = {
    foo: number;
    bar: string
}

type PriceData = {
    [key: string]: number;
}
const data: PriceData = {
    "apple": 100,
    "banana": 200,
    "orange": 300,
}

data.chicken = 250;

type FooBar = {
    foo: string;
    bar: number;
}
type FooBarBaz = {
    foo: string
    bar: number;
    baz: boolean;
}

const obj2: FooBarBaz = {
    foo: "Hello",
    bar: 123,
    baz: false
};

const obj3: FooBar = obj2
