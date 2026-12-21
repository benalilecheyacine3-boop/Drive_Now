function bookCar(carName) {

alert("You selected: " + carName);
}
const cars = [

    {

        name: "BMW Series 3",

        type: "Luxury",

        price: 8000,

        image: "images/car1.jpg"

    },

    {

        name: "Mercedes Class C",

        type: "Luxury",

        price: 10000,

        image: "images/car2.jpg"

    },

    {

        name: "Peugeot 208",

        type: "Economy",

        price: 5000,

        image: "images/car3.jpg"

    }

];

function displayCars() {

    let search = document.getElementById("search").value.toLowerCase();

    let type = document.getElementById("type").value;

    let price = document.getElementById("price").value;

    let result = cars.filter(car => {

        return car.name.toLowerCase().includes(search) &&

        (type === "all" || car.type === type) &&

        (price === "all" || car.price <= Number(price));

    });

    let output = "";

    result.forEach(car => {

        output += `

            <div class="car-card">

                <img src="${car.image}" alt="${car.name}">

                <h3>${car.name}</h3>

                <p>${car.type}</p>

                <p>${car.price.toLocaleString()} DA / Day</p>

                <button onclick="bookCar('${car.name}')">

                    Book Now

                </button>

            </div>

        `;

    });

    document.getElementById("carList").innerHTML =

        output || "<p>No cars found.</p>";

}

document.getElementById("search").addEventListener("input", displayCars);

document.getElementById("type").addEventListener("change", displayCars);

document.getElementById("price").addEventListener("change", displayCars);

displayCars();