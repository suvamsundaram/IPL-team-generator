var arr = [
    {
        team: 'CSK',
        teamName: 'Chennai Super Kings',
        captain: 'Captain: MSD',
        trophies: 'Trophies: 5',
        color: 'linear-gradient(135deg, #ccae14ff, #FFF689)'
    },
    {
        team: 'RCB',
        teamName: 'Royal Challengers Bengaluru',
        captain: 'Captain: Rajat Patidar',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #D71920, #000000)'
    },
    {
        team: 'MI',
        teamName: 'Mumbai Indians',
        captain: 'Captain: Hardik Pandya',
        trophies: 'Trophies: 5',
        color: 'linear-gradient(135deg, #004BA0, #E2B13C)'
    },
    {
        team: 'RR',
        teamName: 'Rajasthan Royals',
        captain: 'Captain: Sanju Samson',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #EA1A7F, #1A2B8F)'
    },
    {
        team: 'SH',
        teamName: 'Sunrisers Hyderabad',
        captain: 'Captain: Pat cummins',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #FF822A, #D1362A)'
    },
    {
        team: 'KKR',
        teamName: 'Kolkata Knight Riders',
        captain: 'Captain: Ajinkya Rahane',
        trophies: 'Trophies: 3',
        color: 'linear-gradient(135deg, #3A225D, #C8A951)'
    },
    {
        team: 'GT',
        teamName: 'Gujarat Titans',
        captain: 'Captain: Shubman Gill',
        trophies: 'Trophies: 1',
        color: 'linear-gradient(135deg, #D4AF37, #1B213A)'
    },
    {
        team: 'LSG',
        teamName: 'Lucknow Super Giants',
        captain: 'Captain: Rishabh Pant',
        trophies: 'Trophies: 0',
        color: 'linear-gradient(135deg, #42C2FF, #FF8F1F)'
    },
    {
        team: 'DC',
        teamName: 'Delhi Capitals',
        captain: 'Captain: Axar Patel',
        trophies: 'Trophies: 0',
        color: 'linear-gradient(135deg, #17479E, #D8232A)'
    },
    {
        team: 'PBKS',
        teamName: 'Punjab Kings',
        captain: 'Captain: Shreyas Iyer',
        trophies: 'Trophies: 0',
        color:'linear-gradient(135deg, #17479E, #D8232A)'
    },
]

var main = document.querySelector('main')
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
    main.style.background = winner.color
})