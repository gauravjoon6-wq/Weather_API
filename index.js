function sajid(){

    let city = document.getElementById("city").value;

    let apiKey = "c1c9486a55c74e8184c115905261706";

    let url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
    // https://api.weatherapi.com/v1/current.json?key=eda12a6ffe4043b7b5572345261706&q=Delhi

    fetch(url)
    .then(response => response.json())
    .then(data => {

        document.getElementById("gaurav").innerHTML =
        `
        City: ${data.location.name}<br><hr>
        Temperature: ${data.current.temp_c}°C<br><hr>
        Weather: ${data.current.condition.text}
        `;

    });

}