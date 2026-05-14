const adj = ["super","wonderful","bad","angry","careful"];
function myfunc(){
    const userName = prompt("enter your name: ");
    const nameAdj = Math.floor(Math.random() * adj.length);
    console.log(adj[nameAdj]+ " " + userName);
}
myfunc();