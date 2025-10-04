type HasName = {
    name: string;
};
type Family<Parent extends HasName, Child extends HasName = Animal> = {
    mother: Parent;
    father: Parent;
    child: Child;
};

type Animal = {
    name: string;
};
type Human = {
    name: string;
    age: number;
};

type T = Family<Animal, Human>;

type HasLength = { length: number };
const obj: HasLength = "foobar";

let val: {} = 123;
val = "foobar";
val = { num: 1234};

