const url="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json";
const dropdown=document.querySelectorAll("select");
const fromcurr=document.querySelector(".from select");


for (let select of dropdown){
    for(let currcode in countryList){
        let newoption=document.createElement("option");
        newoption.innerText=currcode;
        newoption.value=currcode;
        select.append(newoption);
        if(select.name==="f"&&currcode==="USD"){
            newoption.selected="selected";    
        }
        else if( select.name==="t"&&currcode==="INR"){
            newoption.selected="selected"
        }
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    });

    };



    
const updateflag= (ele)=>{
     let currcode=ele.value;
        let countrycode=countryList[currcode];
        newsrc=`https://flagsapi.com/${countrycode}/shiny/64.png`;
        let img=ele.parentElement.querySelector("img");
        img.src=newsrc;
};


const updateROE=async()=>{
    let amount=document.querySelector(".first input")
    let amountval=amount.value;
    if(amountval===""||amountval<1){
        amountval=1;
        amountval="1";
    }
}


