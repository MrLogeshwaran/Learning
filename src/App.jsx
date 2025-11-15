
import './App.css'
import First from './web'

function App() {
  
  // let name = " Hello World! "
  // let names = name.toUpperCase()
  // let names1 = name.toLowerCase()
  // let names2 = name.charAt(9)
  // let names3 = name.substring(6,11)
  // let names4 = name.replace("World!", "Logesh")
  // let names5 = name.split(" ")
  // let names6 = name.trim()


  // console.log(names)
  // console.log(names1)
  // console.log(names2)
  // console.log(names3)
  // console.log(names4)
  // console.log(names5)
  // console.log(names6)
// -----------------------------------------------------------
  /*const name = 'logesh'
  const age = 24

  const msg = `My name is ${name} and I'm ${age} years old!..`
  console.log(msg)*/

  // ----------------------------------------------------------

  /*function add (a,b){
    if(a&&b){
      return a+b
    }
   return 0
  }
  let rerult = add(6,6)
  console.log(rerult)*/

// ------------------------------------------------------------

  /* function outers(){
    for(var i = 1; i<=10; i++){
      setTimeout(function(){
        console.log(`No : ${i}`)
      }, i*3000)
    }
  }
  outers() */

  // ----------------------------------------------------------

  /*const user = {
     name: "Logesh",
     normalFn:function(){
      setTimeout(function(){
        console.log("Hey : "+ this.name)
      },1000)
     },
     ArrowFn:function(){
      setTimeout(()=>{
        console.log("Hey : "+ this.name)
      },2000)
     }  
  }
  user.normalFn()
  user.ArrowFn() */

  // ----------------------------------------------------------


  /*function sum(...num){
    return num.reduce((a,b) => a+b,0)
  }
  console.log(sum(1,2,3,4))*/

  //----------------------------------------------------------

  /* function handleName(nami){
    setTimeout(()=>{
      console.log(`Hi ${nami} I'm the doctor, how can i help you?`)
    },3000);
    setTimeout(()=>{
      console.log(`You will be alright! Tack these medicines. Tack Care`)
    },5000)
  }
  function greetuser(nami, callback){
    console.log(`Hello ${nami}`)
    callback(nami)
  }
  greetuser('Logesh',handleName)*/

  //------------------------------------------------------

  /* 
  const numbers = [1,2,3,4,5,6,7,8]

  numbers.map((vals)=>{
    setTimeout(()=>{
      console.log(`numbers is line by line ${vals}`)
    },2000)
    
  }) */

  //---------------------------------------------------
  //                  Array
/*
  const color = ['logesg',1,4.5,'Q',{id:45},true]
  console.log(color.push("78952"))
   console.log(color) */

   //-----------------------------------------------
/*
   const num = [1,2,3,4,5]
    num.forEach((count)=>{
    let counts = count + 1
    console.log(`Enter the value number is ${counts}`)
   })
   */

   //----------------------------------------------
   /*
   const prices = [2,5,7,16,50,38]
   const discountAmount = 1
   const discountPrices = prices.map((price)=>{
    return price - discountAmount
   })
   console.log(discountPrices)
   */

   //-------------------------------------------------

  /*
   const numbers = [1,3,6,8,11]

   const greater7 = numbers.filter((number)=>{
   return number > 7
   })
   console.log(greater7)
   */

   //---------------------------------------------------

   /*
   const animals = [
    {name:'Shark',habitat:'Oceak'},
    {name:'Lion',habitat:'Savanna'},
    {name:'Whale',habitat:'Oceak'},
    {name:'Monkey',habitat:'Jungle'}
   ]

   const OneAnimals = animals.filter((animal)=>{
    return animal.habitat == 'Oceak'
   })

   console.log(OneAnimals)
   */

   //---------------------------------------------------

      /*
    const numbers = [10,20,30,20,40]

   const result = numbers.some((number)=>{
    return number > 20
   })
   console.log(result)
   */

   //---------------------------------------------------

      /*
     const numbers = [1,2,3,4,5]

   const result = numbers.reduce((number, count)=>{
    return number + count
   },0)

   console.log(result)
   */
 
      /*
     const numbers = [1,7,9,8,11,2]

   const result = numbers.sort((a,b)=>{
    return b-a
   })
   console.log(result)
   */
 
    /*
  const names = ['Logesh', 'Atlee', 'Vijay']

  const result = names.sort()
  console.log(result)
   */

  

  return (
    <div>
      <First/>
    </div>
  )
}

export default App
