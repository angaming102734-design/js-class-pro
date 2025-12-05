var Urdu =Number(prompt('enter you Urdu marks'));
var Math =Number(prompt('enter you Math marks'));
var Shindi =Number(prompt('enter you Shindi marks'));
var english = Number(prompt ('enter your english marks'));

var sum =Urdu + Math + Shindi + english

var marksObtainted = sum
var totalMarks =600
var Per = (sum*100) /totalMarks

document.write(`Per ${Per}`)

var grade;
if(Per <=100 && Per >90){
   grade ='A+'
   document.write(`<h1> grad is ${grade} </h1>`)
}else if(Per <=90 && Per >80){
   grade ='A1'
   document.write(`<h1> grad is ${grade} </h1>`)
}else if(Per <=80 && Per >70){
   grade ='A'
   document.write(`<h1> grad is ${grade} </h1>`)
}else if(Per <=70 && Per >60){
   grade ='B'
   document.write(`<h1> grad is ${grade} </h1>`)
}else if(Per <=60 && Per >50){
   grade ='C'
   document.write(`<h1> grad is ${grade} </h1>`)
}else if(Per <=50 && Per >40){
   grade ='D'
   document.write(`<h1> grad is ${grade} </h1>`)
}else {
    grade ='Feil'
    document.write(<h1> grad is ${grade} </h1>)
    }
