interface Employeee {
    getName() : string;
    getSalary(): number;
    getRole() : string;
}
class Developer implements Employeee {
    constructor(private name:string, private salary: number) {};

    getName(): string {
        return this.name
    }
    getSalary(): number {
        return this.salary
    }
    getRole(): string {
        return "Developer"
    }
}
class Designer implements Employeee {
    constructor(private name:string, private salary: number) {};

    getName(): string {
        return this.name
    }
    getSalary(): number {
        return this.salary
    }
    getRole(): string {
        return "Designer"
    }
} 

interface CompositeEmployee extends Employeee {
    addEmployees(employee : Employeee) : void;
    removeEmployees(employee : Employeee): void;
    getEmployees() : Employeee[];
}

class Manager implements CompositeEmployee {
    private employees : Employeee[] = [];

    constructor(private name:string, private salary: number) {}

    getName(): string {
        return this.name
    }
    getSalary(): number {
        return this.salary
    }
    getRole(): string {
        return "Designer"
    }
    // voilation of SRP -> manager details & function in same class 
    addEmployees(employee : Employeee): void {
        this.employees.push(employee);
    }
    removeEmployees(employee: Employeee): void {
        const index = this.employees.indexOf(employee);
        if (index !== -1) {
            this.employees.splice(index , 1);
        }
    }
    getEmployees(): Employeee[] {
        return this.employees;
    }
}

const emp1 = new Developer("Jane", 35000)
const emp2 = new Developer("John", 35000)
const emp3 = new Developer("Annu", 35000)

const manager = new Manager("Michal", 50000);
manager.addEmployees(emp1)
manager.addEmployees(emp2)
manager.addEmployees(emp3)
manager.getEmployees();