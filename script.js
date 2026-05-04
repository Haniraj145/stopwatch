//Taking Reference of ids
let data = document.getElementById("p");

let Start = document.getElementById("Start")

let stop = document.getElementById("Stop")

let getTime  = document.getElementById("Get-Time")

let Clear = document.getElementById("Clear")

let Reset = document.getElementById("Reset")

// defining Function for Start

let date;
let sett = null;
const timing = ()=>{
    date= new Date().toLocaleString();
    document.getElementById("p").innerText=date;
    
 sett = setTimeout(()=>{
timing();
},1000)
}

Start.addEventListener("click", ()=>{
    timing();
})

// defining function for stop

const reallyStop = () =>{
 clearTimeout(sett);
}


stop.addEventListener("click", ()=>{
    reallyStop();
})

//defining the function for getTime

// defining the function for getTime
const MAKEdiv = () => {
    let div = document.createElement("div");
    div.classList.add("now");

    date = new Date().toLocaleString();
    div.innerHTML = `<p>${date}</p>`;

    document.getElementById("don").append(div);
};

getTime.addEventListener("click", () => {
    MAKEdiv();
});


const gayab = ()=>{
don.innerText=date="";
}

Clear.addEventListener("click", (e)=>{
    gayab();
})

const Rezero = ()=>{
     clearTimeout(sett);
    data.innerText=date=0;
}


Reset.addEventListener("click", (e)=>{
    Rezero();
})


