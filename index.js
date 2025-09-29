let balance = 10000;
 let balanceSpan = document.querySelector('#balanceSpan');
 let input = document.querySelector('input');
 let table = document.querySelector('table tbody');

 let history = [];

let showHistory =() => {
    table.innerHTML = '';
    history.forEach( (el,index)=>{
        let row = `
        <tr>
           <td>${index + 1}</td>
           <td>${el.beforBalance}</td>
           <td>${el.amount}</td>
           <td>${el.type}</td>
           <td>${el.afterBalance}</td>
        </tr>
        `;
        table.innerHTML += row ;
    })
};

 let showBalance = () => {
   balanceSpan.innerText =  balance;
 };

 let deposit =() => {
    let amount = +input.value;
    let newRecord =  {
        beforBalance: balance,
        amount: amount,
        type:'deposit',
        afterBalance: balance + amount
    };
   history.push(newRecord);
    balance = balance + amount;
   showHistory();
   showBalance();
   input.value = '';
 };

 let withdraw = () => {
    let amount = +input.value;
    if( amount <= balance) {
    let newRecord =  {
        beforBalance: balance,
        amount: amount,
        type:'withdraw',
        afterBalance: balance - amount,
     };
     history.push(newRecord);
    showHistory();
    balance = balance - amount;
    showBalance();
    input.value = '';      
    }else {
        alert('Oops something wrong')
    }
 };