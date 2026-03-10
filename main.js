function showTotal(){
    const TICKET_PRICE = 250.00;
    const ADMIN_FEE = 50.00;
    let ticketQty = Number(document.getElementById(qty).value);
    let subtotal = Number(TICKET_PRICE) * Number(ticketQty);
    let totalPrice = Number(subtotal) + Number(ADMIN_FEE);

    document.getElementById("subt").innerHTML= subtotal;
    document.getElementById("total").innerHTML= totalPrice;
    
}