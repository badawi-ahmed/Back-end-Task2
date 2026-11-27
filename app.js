
require("dotenv").config();
const readline = require("readline")


const forecast = require ("./data1/forecast")

const geucode = require ("./data1/geocode")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter the name of a country : ", (country) => {
    rl.close()

    geucode(country, (error , data)=>{
        if (error) {
            console.log("ERORR : " , error)
            return
        }

        forecast(data.latitudele , data.longtitudle ,(error,weather)=>{
            if (error) {
                console.log("EROORR : " , error)
                return
            }

            console.log("-----------------------------")
            console.log("Country   : " , country)
            console.log("Longitude : " , data.longtitudle)
            console.log("Latitude  : " , data.latitudele)
            console.log("Weather   : " , weather)
            console.log("-----------------------------")
        })
    })
})