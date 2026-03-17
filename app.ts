let stdId : number = 1111;
let stdName = 'lee';
let age = 20;
let gender = 'male';
let course = 'Typescript';
let completed = false;

// 열거형 : 사용자 정의 타입
enum GenderType{
    Male = 'male',
    female = 'female',
    GenderNeutral = 'neutral'
}

interface Student{
    stdId : number ;
    stdName : string;
    age : number;
    gender : string;
    course : string;
    completed : boolean;
}

class MyStudent implements Student{
    stdId = 1342;
    stdName = 'jung';
    age = 22;
    gender : 'male' | 'female' = 'male';
    course = 'typescript';
    completed = true 
    
    setName(name : string) : void{
        this.stdName = name;
        console.log('이름 설정 : ' + this.stdName)
    }
}

function getInfo(id : number) : Student
{
    return {
    stdId : id,
    stdName : 'lee',
    age : 20,
    gender : 'female',
    course : 'javascript',
    completed : true    
    };
}

const myInstance = new MyStudent();
myInstance.setName('정하은');

let std = {
    stdId : 1342,
    stdName : 'jung',
    age : 22,
    gender : 'male',
    course : 'typescript',
    completed : true 
}
function setInfo(student : Student) : void{
    console.log(student)
}

setInfo(std);

const user : {name : string, age : number} = {
    name : 'john',
    age : 25
};

// type strOrNum = number | string;

// let numSTR : strOrNum = 100;
// let item : number;

// function convertTostring(val : number | string): string{
//     if(typeof val == 'string'){
//         item = 0;
//     }else{
//         item = val;
//     }

//     return String(val);
// }

// function convertToNumber(val : number | string): number{
//     return Number(val);
// }

// console.log(String);
// console.log(Number);

// js 는 let numbers = [1, 2, 3, 4, 5]
// let numbers = new Array([1, 2, 3, 4, 5])

// ts는 
// let numbers : number[] = [1,2,3,4,5];

// let fruits : string[] = ['apple', 'banana','orange'];

// for (let i = 0; i < numbers.length; i++){
//     console.log(numbers[i])
// }

// for (let i = 0; i < numbers.length; i++){
//     console.log(fruits[i])
// }

// let mixedArray : (number | string)[] = [1, "two", 3, "four"];

// let infer = [1,2,3]; // 타입 추론

// for(let i = 0; i <infer.length;i++){
//     console.log(infer[i])
// }

// let readOnlyArray : ReadonlyArray<number> = [1,2,3]

// // 튜플 : 타입의 순서가 정해져 있다.
// let greeting : [number, string, boolean] = [1, 'hello',true]

let firstArray = [1,2,3];
let secondArray = [4,5,6];

let combinedArray = [...firstArray, ...secondArray];

for(let i = 0; i < combinedArray.length;i++){
    console.log(combinedArray[i])
}
