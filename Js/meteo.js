const url = "https://geocoding-api.open-meteo.com/v1/search?name="

// https://geocoding-api.open-meteo.com/v1/search?name

async function getmeteo(name) {
    try {
        const resp = await axios.get(`${url}${name}`);
        const data = resp.data

    } catch (error) {
        alert("Request failed:", error.message);

    }

}

const villename = document.getElementById('villename')
const searchbtn = document.getElementById('searchvillebtn')

searchbtn.addEventListener("click", ()=>{
    const nameinput = villename.value 
    getmeteo(nameinput)

})