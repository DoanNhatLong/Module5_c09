let playersData = [
    { id: 1, code:"BAR-10", name: "Messi", date: "10/2/2000", value:50, position:"ST" },
    { id: 2, code:"RAL-07",name: "Ronaldo", date: "10/2/2010", value:20, position:"ST" },
    { id: 3, code:"BAR-11",name: "Neymar",  date: "10/5/2003", value:53, position:"LW" },
    { id: 4, code:"LIV-12",name: "Salah",  date: "10/4/2004", value:44, position:"RW" },
    { id: 5, code:"ARS-14",name: "Saka",  date: "10/3/2005", value:20, position:"LM" },
    { id: 6, code:"CHE-16",name: "Cole", date: "12/2/2007", value:40, position:"CM" },
];

export function getAll(){
    return [...playersData]
}

export function deleteByCode(code){
    playersData = playersData.filter(p=>p.code!==code);
    return [...playersData]
}

export function addPlayer(newPlayer){
    playersData = [...playersData,newPlayer];
    return [...playersData]
}

export function searchPlayer(name){
    return playersData.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );
}

export function updatePlayer (updatePlayer){
    playersData= playersData.map(p=>
        p.id===updatePlayer.id ? updatePlayer : p
    )
    return [...playersData]
}