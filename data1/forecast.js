
// const { error } = require("node:console")
const request = require("request")

const forecast =( latitudele ,longtitudle , callback) =>{

const url = "https://api.weatherapi.com/v1/current.json?key=df63679849f344999b455203262310&q=" + latitudele + "," + longtitudle 



request ( {url , json:true} , (error , response) =>{
    // const data = JSON.parse(response.body)
    // console.log(data)
    if (error){
        callback( "Unable to connect wather api service" , undefined )
    }else if ( response.body.error ){
    callback (response.body.error.message, undefined)
    // console.log( response.body.current.condition.text)
    }else{
        callback( undefined , response.body.location.name + " it is :" + response.body.current.condition.text 
         + "and temp is : "  + response.body.current.temp_c
         )
    }
})

}

module.exports= forecast