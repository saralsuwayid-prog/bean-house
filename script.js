function calculateTotal() {
    var ethiopiaQty = parseInt(document.getElementById("ethiopiaQty").value);
    var colombiaQty = parseInt(document.getElementById("colombiaQty").value);
    var yemenQty = parseInt(document.getElementById("yemenQty").value);
    var brazilQty = parseInt(document.getElementById("brazilQty").value);

    var subtotal = (ethiopiaQty * 65) + (colombiaQty * 60) + (yemenQty * 85) + (brazilQty * 55);
    var shipping = 0;

    if (subtotal > 0) {
        shipping = 20;
    }

    var total = subtotal + shipping;

    document.getElementById("subtotal").innerHTML = subtotal;
    document.getElementById("shipping").innerHTML = shipping;
    document.getElementById("total").innerHTML = total;
}

function placeOrder() {
    var customer = document.getElementById("customer").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var city = document.getElementById("city").value;
    var address = document.getElementById("address").value.trim();
    var agree = document.getElementById("agree").checked;

    calculateTotal();
    var total = parseInt(document.getElementById("total").innerHTML);

    if (total === 0) {
        alert("Please select at least one coffee crop before placing your order.");
        return;
    }

    if (customer === "" || phone === "" || city === "" || address === "") {
        alert("Please fill in all required shipping information.");
        return;
    }

    if (!agree) {
        alert("Please confirm that your information is correct.");
        return;
    }

    var orderTime = new Date().toLocaleString();
    var confirmationBox = document.getElementById("orderConfirmation");

    if (confirmationBox) {
        confirmationBox.innerHTML =
            "<h3>Order Confirmed</h3>" +
            "<p><b>Customer:</b> " + customer + "</p>" +
            "<p><b>City:</b> " + city + "</p>" +
            "<p><b>Total Paid:</b> " + total + " SAR</p>" +
            "<p><b>Order Time:</b> " + orderTime + "</p>";
    }

    alert("Thank you, " + customer + "! Your order has been placed successfully.\nTotal Amount: " + total + " SAR");
    document.getElementById("orderForm").reset();
}
