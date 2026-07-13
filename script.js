//Toggle-button
 
let table=document.getElementById("table");
let btn=document.getElementById("tshow");
 
let addbtn=document.getElementById("addbtn");
let sumbtn=document.getElementById("sumtable");
 
 
btn.addEventListener("click",()=>{
 
    if (table.style.display === "none") {
        table.style.display = "table";
        addbtn.style.display="block";
        sumbtn.style.display="table";
        btn.innerHTML="<h3>Hide</h3>";
    } else {
        table.style.display = "none";
        addbtn.style.display="none";
        sumbtn.style.display="none";
        btn.innerHTML="<h3>Show</h3>";
    }
   
})
 
//row-add
addbtn.addEventListener("click",()=>{
    let row=table.insertRow();
    row.insertCell(0).innerHTML=`<input type="number" min="1" placeholder="S.no" class="inp">`;
    row.insertCell(1).innerHTML=`<input type="number" min="100" max="999" placeholder="P code" class="inp">`;
    row.insertCell(2).innerHTML=`<input type="text" minlength="2" placeholder="Product Name" class="inp">`;
    row.insertCell(3).innerHTML=`<input type="number" min="0" placeholder="Quantity" class="inp">`;
    row.insertCell(4).innerHTML=`<input type="number" min="0" placeholder="Rate" class="inp" >`;
    row.insertCell(5).innerHTML="Generated soon";
    row.insertCell(6).innerHTML=`<button class="submit">Submit</button>`;
})
 
// Submit & Edit logic (Event Delegation)
table.addEventListener("click", (e) => {
 
    if (e.target.classList.contains("submit")) {
 
        let row = e.target.closest("tr");
        let inputs = row.querySelectorAll("input");
 
        let sno = inputs[0].value;
        let pcode = inputs[1].value;
        let pname = inputs[2].value;
        let qnty = inputs[3].value;
        let rate = inputs[4].value;
        let amount;
 
        row.innerHTML = `
            <td>${sno}</td>
            <td>${pcode}</td>
            <td>${pname}</td>
            <td>${qnty}</td>
            <td>${rate}</td>
            <td class="amount">${amount=Number(rate)*Number(qnty)}</td>
            <td><button class="edit">Edit</button></td>
        `;
    }
    else if(e.target.classList.contains("edit"))
    {
         let row = e.target.closest("tr");
 
 
        let sno = row.cells[0].textContent;
        let pcode = row.cells[1].textContent;
        let pname = row.cells[2].textContent;
        let qnty = row.cells[3].textContent;
        let rate = row.cells[4].textContent;
        let amount=row.cells[5].textContent;
 
        row.innerHTML = `
 
            <td><input type="number" min="1" placeholder="S.no" class="inp" value="${sno}"></td>
            <td><input type="number" min="100" max="999" placeholder="P code" class="inp" value="${pcode}"></td>
            <td><input type="text" minlength="2" placeholder="Product Name" class="inp" value="${pname}"></td>
            <td><input type="number" min="0" placeholder="Quantity" class="inp" value="${qnty}"></td>
            <td><input type="number" min="0" placeholder="Rate" class="inp" value="${rate}"></td>
            <td class="amount">old amount ${amount}</td>
            <td><button class="submit">Submit</button></td>
        `;
    }
 
});


//total amount
let sumtable=document.getElementById("sumtable");

sumtable.addEventListener("click",()=>{

    let total = 0;

    let amounts = document.querySelectorAll("#table .amount");

    amounts.forEach((cell)=> {
        total += Number(cell.textContent)||0;
    });

    document.getElementById("totalamount").textContent = total;

})