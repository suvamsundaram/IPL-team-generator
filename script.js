var arr = [
    {
        team: 'CSK',
        teamName: 'Chennai Super Kings',
        captain: 'Captain: Ruturaj Gaikwad ',
        trophies: 'Trophies: 5',
        color: 'linear-gradient(135deg, #ccae14ff, #FFF689)',
        img:'186DF6D8-753F-4A07-A05F-3936BBBAEF8E.png'
    },
    {
        team: 'RCB',
        teamName: 'Royal Challengers Bengaluru',
        captain: 'Captain: Rajat Patidar',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #D71920, #000000)',
        img:'FC1E3D58-DCAB-4598-8B12-9B0BAF4B7B6D.png'
    },
    {
        team: 'MI',
        teamName: 'Mumbai Indians',
        captain: 'Captain: Hardik Pandya',
        trophies: 'Trophies: 5',
        color: 'linear-gradient(135deg, #004BA0, #E2B13C)',
        img:'B0E4449C-3564-4667-A175-B9E1812FB652.png'
    },
    {
        team: 'RR',
        teamName: 'Rajasthan Royals',
        captain: 'Captain: Sanju Samson',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #EA1A7F, #1A2B8F)',
        img:'06241DB3-37DA-48B9-8D95-47BA43A56A80.png'
    },
    {
        team: 'SH',
        teamName: 'Sunrisers Hyderabad',
        captain: 'Captain: Pat cummins',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #FF822A, #D1362A)',
        img:'2D66ABB0-21E4-4925-B716-97E3C86F845A.png'
    },
    {
        team: 'KKR',
        teamName: 'Kolkata Knight Riders',
        captain: 'Captain: Ajinkya Rahane',
        trophies: 'Trophies: 3',
        color: 'linear-gradient(135deg, #3A225D, #C8A951)',
        img:'31968E77-9660-4585-894D-EA4C2FB4F925.png'
    },
    {
        team: 'GT',
        teamName: 'Gujarat Titans',
        captain: 'Captain: Shubman Gill',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #D4AF37, #1B213A)',
        img:'0451886E-A8A6-4990-B141-70A40F85391B.png'
    },
    {
        team: 'LSG',
        teamName: 'Lucknow Super Giants',
        captain: 'Captain: Rishabh Pant',
        trophies: 'Trophies: 0',
        color: 'linear-gradient(135deg, #42C2FF, #FF8F1F)',
        img:'85D5ADAC-671B-4A4A-B8EE-B4F7CD921BB7.png'
    },
    {
        team: 'DC',
        teamName: 'Delhi Capitals',
        captain: 'Captain: Axar Patel',
        trophies: 'Trophies: 0',
        color: 'linear-gradient(135deg, #17479E, #D8232A)',
        img:'C636A4DB-AB4F-4830-9AEB-75853212D9B3.png'
    },
    {
        team: 'PBKS',
        teamName: 'Punjab Kings',
        captain: 'Captain: Shreyas Iyer',
        trophies: 'Trophies: 0',
        color:'linear-gradient(135deg, #17479E, #D8232A)',
        img:'53FB2EC8-00CE-47D0-9113-F0FFB75D5B4E.png'
    },
]

var main = document.querySelector('main')
var cont = document.querySelector('.container')
var h1 = document.querySelector('h1')
var h4 = document.querySelector('h4')
var h2 = document.querySelector('h2')
var h5 = document.querySelector('h5')
var h6 = document.querySelector('h6')
var btn = document.querySelector('button')

btn.addEventListener('click',function(){
    var winner = arr[Math.floor(Math.random()*arr.length)]
    h4.innerHTML = winner.team
    h2.innerHTML = winner.teamName
    h5.innerHTML = winner.captain
    h6.innerHTML = winner.trophies
    cont.style.background = winner.color
    main.style.backgroundImage = `url(${winner.img})`;
    main.style.backgroundSize = "contain";
    main.style.backgroundPosition = "center center";
    main.style.backgroundRepeat = "no-repeat";
})