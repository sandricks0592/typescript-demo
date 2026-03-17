// 일반적인 직원 정보
// interface Employee {
//     empName: string;
//     age: number;
//     empJob: string;
// }
// 실제 데이터 객체 생성
var inform = {
    empName: "이지환",
    age: 27,
    empJob: "개발자"
};
// function printEmp(emp: Employee) : void{
//     const { empName,age, empJob} = emp
//     console.log(`${empName}의 나이는 ${age}이고, 직업은 ${empJob}입니다.`);
// }
var Employee = /** @class */ (function () {
    function Employee() {
        var _this = this;
        this.printEmp = function () {
            console.log("".concat(_this.empName, "\uC758 \uB098\uC774\uB294 ").concat(_this.age, "\uC774\uACE0, \uC9C1\uC5C5\uC740 ").concat(_this.empJob, "\uC785\uB2C8\uB2E4."));
        };
    }
    return Employee;
}());
