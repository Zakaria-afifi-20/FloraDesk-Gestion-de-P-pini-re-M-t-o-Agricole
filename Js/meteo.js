const url = "https://geocoding-api.open-meteo.com/v1/search?name="

let latitude;
let longitude;

async function getname(name) {
    try {
        const resp = await axios.get(`${url}${name}&count=1&language=fr&format=json`);
        const data = resp.data.results
        latitude = data[0].latitude
        longitude = data[0].longitude
    } catch (error) {
        alert(error);
    }
}
const meteodiv = document.getElementById('resultmeteo')
let temperatur = document.getElementById('temperatur')
let vent = document.getElementById('vent')
let preci = document.getElementById('preci')

async function getmeteo() {
    try {
        let url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=precipitation_probability_mean`
        const resp = await axios.get(url)
        const data = resp.data
        temperatur.textContent = `${data.current.temperature_2m}${data.current_units.temperature_2m}`
        vent.textContent = `${data.current.wind_speed_10m}${data.current_units.wind_speed_10m}`
        preci.textContent = `${data.daily.precipitation_probability_mean[0]}%`
    } catch (error) {
        alert(error)
    }
}

const villename = document.getElementById('villename')
const searchbtn = document.getElementById('searchvillebtn')
const loader = document.getElementById('loader')

villename.addEventListener("change", async () => {
    loader.classList.remove('d-none')
    const nameinput = villename.value
    if (nameinput == "") {
        loader.classList.add('d-none')
        temperatur.textContent = ""
        vent.textContent = ""
        preci.textContent = ""
        return

    } else {
        await getname(nameinput)
        await getmeteo()
        loader.classList.add('d-none')
    }
})