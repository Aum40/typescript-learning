// let str: string;
// str = 'hello world';
// // str = 50;
// let isActive: boolean;
// isActive = true;

// let isActive: boolean;
// let num: 'HELLO';
// num.toFixed(5);
// num.toUpperCase();

//NULL,UNDIFINED
// let n: null;
// n = 90;
// let u: undefined;

//TYPE INFERENCE
// let str = 'HELLO';
// str = 20;

// const PORT = 3000;
// let PORT1 = 3000;

//ANY,UNKNOW
// let a: any = 'HELLO';
// let u: unknown = 'HELLO';

// console.log(a.toLowerCase());
// if (typeof u === 'string') {
//   console.log(u.toLowerCase());
// }

//UNION TYPE
// let a: string | number;
// a = 40;
// a = 'HELLO';
// a = true;

// let name: string | null | undefined = 'lalala';
// name = 'jack';
// name = null;
// name = 90;

// type alphanumeric = string | number;
// let an: alphanumeric;

// type Todo = { id: number; title: string; status: boolean; dueDate: Date };
// const todo: Todo = {
//   id: 1,
//   title: 'test',
//   status: true,
//   dueDate: new Date(),
// };

// LITERAL TYPE
// const a = 90;
// let priority: 'HiGHT' | 'MEDIUM' | 'LOW' = 'HiGHT';
// priority = 'VERY HIGHT';

enum status {
  PENDING,
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'adasds',
  CANCELED = 'sadasdad',
}

let s: status = status.CANCELED;
console.log(s);
