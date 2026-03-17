// 일반적인 직원 정보
// interface Employee {
//     empName: string;
//     age: number;
//     empJob: string;
// }

// 실제 데이터 객체 생성
const inform: Employee = {
    empName: "이지환",
    age: 27,
    empJob: "개발자"
};

// function printEmp(emp: Employee) : void{
//     const { empName,age, empJob} = emp
//     console.log(`${empName}의 나이는 ${age}이고, 직업은 ${empJob}입니다.`);
// }

class Employee{
    empName: string;
    age: number;
    empJob: string;

    printEmp = () : void => {
        console.log(`${this.empName}의 나이는 ${this.age}이고, 직업은 ${this.empJob}입니다.`);
    }
}