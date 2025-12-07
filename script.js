let rank;

ranking();
if(rank>4){
    document.body.addEventListener("mousemove", strobeLight);
}
console.log(rank)
difficultButton()
let difficulty=rank

function ranking(){   
    alert("Before you go further, I need to ask you a question.");
    let grade = prompt("What grade are you giving this project? (give number out of 100)");
    let teachers = ["Armey", "Lyons", "Gutting", "Clone", "Ingwerson", "Worrel"];
    if(grade<=50){
        rank = 6;
    }else if(grade<=60){
        rank = 5;
    }else if(grade<=70){
        rank = 4;
    }else if(grade<=80){
        rank = 3;
    }else if(grade<=90){
        rank = 2;
    }else if(grade<=95){
        rank = 1;
    }else{
        rank = 0;
    }
    let rankHead = document.createElement("h1");
    rankHead.innerHTML = "Teacher Ranking";
    document.body.appendChild(rankHead);
    let rankList = document.createElement("ol");
    document.body.appendChild(rankList);
    for(var i=0; i<teachers.length; i++){
        if(rank==i){
        let teacherList = document.createElement("li");
        teacherList.innerHTML = "Trib";
        rankList.appendChild(teacherList);
        }
        if(rank==6 && i==teachers.length-1){
        let teacherList1 = document.createElement("li");
        teacherList1.innerHTML = teachers[i];
        rankList.appendChild(teacherList1);
        let teacherList2 = document.createElement("li");
        teacherList2.innerHTML = "Trib";
        rankList.appendChild(teacherList2);
        }else{
        let teacherList = document.createElement("li");
        teacherList.innerHTML = teachers[i];
        rankList.appendChild(teacherList);
        }
    }
}
function difficultButton(){
    if(rank==6){
        let links = document.getElementsByTagName("a");
        for(i=0; i<links.length; i++){
            links[i].setAttribute("onclick", "impossibleButton(event, this);");
        }
    }else if(rank>2){
        let links = document.getElementsByTagName("a")
        for(i=0; i<links.length; i++){
            links[i].setAttribute("onclick", "annoyingButton(event);");
        }
    }
}
function annoyingButton(e){
    if(difficulty==0){
        difficulty = rank
    }else{
        e.preventDefault();
        difficulty = difficulty - 1
    }
}
function impossibleButton(event, element){
    element.innerHTML = "Why even show you any more if you're just going to fail me";
    event.preventDefault();
}
function strobeLight(event){
    if(document.body.style.backgroundColor == "darkseagreen"){
        document.body.style.backgroundColor = "black";
    }if(document.body.style.backgroundColor == "black"){
        document.body.style.backgroundColor = "white";
    }else{
        document.body.style.backgroundColor = "black";
    }
}
