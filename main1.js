let KEY = '8381bde3b01a162ed81d52c0f43bb07d'  // saytdagi sen uchun ayrim beriladigan key
let card = document.getElementById('card')


function weather(city){

    let request = new XMLHttpRequest()
    
    request.addEventListener('readystatechange', ()=>{
    
        console.log(request.readyState);
        
    if(request.readyState == 4){

        let obHavo = JSON.parse(request.responseText)

        console.log(obHavo);
        let tempNum = Math.floor(obHavo.main.temp)
        card.innerHTML = `
        
        <h2>${obHavo.name} - ${obHavo.sys.country}</h2>
        <p>${obHavo.weather[0].main}</p>
        <img src='https://openweathermap.org/img/wn/${obHavo.weather[0].icon}@2x.png'/>
        <h3>${tempNum}°C</h3>        
        `

        
    }else if(request.readyState == 1){
    
        console.log('Loading...');
        
    
    }
    
    
    })
    
    request.open('GET', `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${KEY}&units=metric`)
    request.send()
}
