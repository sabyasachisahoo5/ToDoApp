let todo = []

let task = prompt("Enter what you want")

while(true){
    if(task == "exit"){
        console.log("you are exit from game")
        break
    }
     if(task == "list"){
        for(let i = 0;i < todo.length;i++){
            console.log(i,todo[i])
        }
        
        console.log("----------")
    }
    else if(task == "add"){
        let addd = prompt("Add what you want")
        todo.push(addd)
        console.log("task added")
    }
    else if(task == "delete"){
        let lit = prompt("Delete the porsion")
        todo.splice(lit, 1)
        console.log("deleted the item")
    }
     task = prompt("emter what you want")

    
   


   
}