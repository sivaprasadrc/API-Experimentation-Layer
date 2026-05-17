// console.log("Hello Stars and Hello Moon");



const axios = require('axios');
const XLSX = require('xlsx');
const fs = require('fs');
let ist = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).replace(/[-:]/g, '').slice(0, 14);
let fileName;
const areas = [
    "Tamil Nadu"
];
let res;
let url = '';
let accessToken = null;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rows = [];


const actions = {
    generateGeoJSON,
    pickCordinates
};


async function generateGeoJSON() {
    url = 'https://nominatim.openstreetmap.org/search';
    for (const area of areas) {
        await axios.get(url, {
            headers: {
                'User-Agent': 'your-app-name'
            },
            params: {
                format: 'geojson',
                polygon_geojson: 1,
                q: area,
                limit: 1
            }

        })
            .then(res => {
                const geometry = res.data.features[0].geometry.coordinates;
                fs.writeFileSync(
                    `${area}.geojson`,
                    JSON.stringify(geometry, null, 2),
                    'utf8'

                );
                console.log(`File Saved Successfully: ${area}.geojson`)


            }

            )
            .catch(err => console.error(err.message));
    }
    await sleep(1000);
}



async function pickCordinates() {

    for (const area of areas) {
        url = 'https://nominatim.openstreetmap.org/search?q=' + area + '&format=json';
        await axios.get(url, {
            headers: {
                'User-Agent': 'PostmanGeocodeTest'
            },
            params: {
                q: area,
                format: 'json'
            }
        })
            .then(res => {
                let latitude = res.data[0].lat;
                let longitude = res.data[0].lon;
                console.log(`${area} ${longitude} ${latitude}`)
                if (res.data.length === 0) {
                    rows.push({
                        Address: area,
                        Longitude: '',
                        Latitude: ''
                    });
                } else {
                    rows.push({
                        Address: area,
                        Longitude: longitude,
                        Latitude: latitude
                    });
                }


            }

            )
            .catch(err => console.error(err.message));
    }
    await sleep(1000);


    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Coordinates');
    fileName = 'coordinates' + ist + '.xlsx';
    XLSX.writeFile(workbook, fileName);
    console.log('Excel file created: ' + fileName);
}




(async()=>{
    const commandArr = process.argv;
    for(let i=3; i<process.argv.length;i++){
        console.log(process.argv[i]);
    }
    if(!actions[commandArr[2]]){
        console.log("command like this - node xxx.js actionName - where action names are ");
        for(let action of Object.keys(actions)){
            console.log(action);
        }
        process.exit(1);
    }
     await actions[commandArr[2]]();
})();