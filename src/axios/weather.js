import axios from "axios";

const Weather_API = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = "e417df62e04d3b1b111abeab19cea714";

export const WeatherQuery = async(city) => {
    const {data} = await axios.get(`${Weather_API}?q=${city}&units=metric&appid=${API_KEY}`)
    return data
}