console.log("Hello World");
console.log(5);
console.log(10.5);
console.log("გამარჯობა");
console.log(true);
console.log(false);
console.log(10 < 8); //false

let user = "დავითი";
console.log(user);
user = "გიორგი";
console.log(user);

let color = "yellow";
console.log(color);
color = "red";
console.log(color);

let age = 12;
console.log(age);

let year = "2026";
console.log(year);
year = 2027;
console.log(year);

const subject = "Math";
console.log(subject);

let girl = "Miranda";
girl = "mariam";
console.log(girl);

let studentScore = 90;
console.log(studentScore);

studentScore = 100;
console.log(studentScore);

console.log(10 < 100); //true
console.log(8 > 9); //false;

console.log(100 == 100); //true
console.log(100 == "100"); //true
console.log(100 === "100"); //false;
//= მინიჭება  studentScore = 100;
// == შედარება  100 == 100 //true
// === მკაცრი შედარება 100 === "100" false

console.log("50" == 50); //true
console.log("50" === 50); //false

console.log(15 <= 10); //false
console.log(20 >= 12); //true

//ლოგიკური ოპერატორები

// 1. &&-and (და) --ორივე სრულდება
//  || OR ან-ერთი პირობა სრულდება
//  !-უარყოფა.
//ზაზა არის 14 წლის და ცხოვრობს თბილისში. //true
//ნიკოლოზი ცხოვრობს თბილისში ან არის 20 წლის // true
//ნიკოლოზი ცხოვრობს თბილისში და არის 20 წლის // false

let hasMoney = false;
let hasCard = true;

console.log(hasMoney || hasCard); //true
console.log(hasMoney && hasCard); //false

let hasInternet = true;
let hasTime = false;
console.log(hasInternet || hasTime); //true
console.log(hasInternet && hasCard); //true
let knowPassword = true;
let fingerPrint = false;
console.log(knowPassword || fingerPrint); //true

let hasWifi = true;
console.log(!hasWifi); //false

let bank;
console.log(bank);
bank = "BOG";
console.log(bank);
