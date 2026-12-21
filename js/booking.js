const car = document.getElementById("car");

const start = document.getElementById("startDate");

const end = document.getElementById("endDate");

const total = document.getElementById("totalPrice");

function calculatePrice() {

    let price = Number(

        car.options[car.selectedIndex].dataset.price

    );

    if (!start.value || !end.value) {

        total.textContent = "Total: 0 DA";

        return;

    }

    let startDate = new Date(start.value);

    let endDate = new Date(end.value);

    let days = Math.round(

        (endDate - startDate) / (1000 * 60 * 60 * 24)

    );

    if (days <= 0) {

        total.textContent = "Please select valid dates";

        return;

    }

    total.textContent =

        "Total: " + (days * price).toLocaleString() + " DA";

}

car.addEventListener("change", calculatePrice);

start.addEventListener("change", calculatePrice);

end.addEventListener("change", calculatePrice);

document.getElementById("bookingForm")

.addEventListener("submit", function(event) {

    event.preventDefault();

    calculatePrice();

    alert("Your booking request has been received!");

});
// Get the selected car from the URL
const params = new URLSearchParams(window.location.search);

const selectedCar = params.get("car");

if (selectedCar) {
    car.value = selectedCar;
    calculatePrice();
}