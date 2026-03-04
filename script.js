const currencyHolder = document.getElementById("currency");
const balanceHolder = document.getElementById("balance");
const tNameHolder = document.getElementById("name");
const tAmountHolder =document.getElementById("amount");
const income =document.getElementById("income");
const expense = document.getElementById("expense");
const saveBtn = document.getElementById("save");
const cancelBtn = document.getElementById("cancel");
const displayList = document.getElementById("list_of_transaction");

let symbol = "$";
let currentBalance = 0;
let listOfTransactions = [];
let editIndex = -1;

function editTransaction(index){
    cancelBtn.style.display = "block";
    editIndex = index;
    tNameHolder.value = listOfTransactions[index].name;
    tAmountHolder.value = listOfTransactions[index].amount;
    if(listOfTransactions[index].type=="income"){
        income.checked = true;
    }else{
        expense.checked = true;
    }
}

function deleteTransaction(index){
    listOfTransactions = listOfTransactions.filter((e,index2)=>index !== index2);
    render();
}

function saveData(){
    localStorage.setItem("symbol",symbol);
    localStorage.setItem("balance",currentBalance);
    localStorage.setItem("transactionList",JSON.stringify(listOfTransactions));
}

function loadData(){
    symbol =localStorage.getItem("symbol");
    listOfTransactions = JSON.parse(localStorage.getItem("transactionList"));
    currentBalance = Number(localStorage.getItem("balance"));
}

function render(){
    let currentBalance = listOfTransactions.reduce((total,value)=>{
        return value.type == "expense" ? total - value.amount : total + value.amount;
    },0);
    displayList.innerHTML ="";
    if(listOfTransactions.length == 0){
        displayList.innerHTML = "No Transactions Yet";
    }else{
        listOfTransactions.forEach((e,index)=>{
            displayList.innerHTML += `
            <li class="transaction ${e.type}">
            <p>${e.name}</p>
            <div class="right_side">
              <p>${symbol}${e.amount}</p>
              <button onclick="editTransaction(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
              <button onclick="deleteTransaction(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
          </li>`
        })
    }
    currencyHolder.innerHTML = symbol;
    balanceHolder.innerHTML = currentBalance;
    saveData();
}

cancelBtn.addEventListener("click",()=>{
    editIndex = -1;
    tNameHolder.value = "";
    tAmountHolder.value = "";
    cancelBtn.style.display = "none";
    income.checked = true;
})

saveBtn.addEventListener("click",()=>{
    if(tNameHolder.value == ""|| Number(tAmountHolder.value) <= 0) alert("Please fill all the fields");
    let transaction = {
        name : tNameHolder.value,
        amount : Number(tAmountHolder.value),
        type : income.checked ? "income" : "expense"
    }
    //console.log(transaction);
    if(editIndex == -1){
        listOfTransactions.push(transaction);
    }else{
        listOfTransactions[editIndex] = transaction;
    }
    editIndex = -1;
    tNameHolder.value = "";
    tAmountHolder.value = "";
    cancelBtn.style.display = "none";
    income.checked = true;
    render();
})

loadData();
render();