console.log(range(5, 10));

function range(min: number, max: number): number[] {
    const result = [];
    for (let i = min; i <= max; i++) {
        result.push(i);
    }
    return result;
}

function helloworldNtimes(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log("Hello, World!");
    }
}

helloworldNtimes(3);

type Human = {
    height: number;
    weight: number;
}

const uhyo: Human = {
    height: 1.75,
    weight: 70,
}

const BMI = (human: Human): number => {
    return human.weight / (human.height * human.height);
}
const caclBMI = ({ height, weight }: Human): number => {
    return weight / (height * height);
}

type ReturnObj = {
    bmi: number;
}

const calcBMIObject = ({
    height, weight
}: Human): ReturnObj => ({
    bmi: weight / (height * height)
})