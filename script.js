// const para=document.querySelectorAll('.para')
// para.innerText="This is updated paragraph"
// para.style.color="red"
// console.log(para)

// const para=document.getElementsByClassName('para')
// console.log(para)

// const para2=document.querySelector('.para')
// console.log(para2)

// const para3=document.querySelectorAll('.para')
// console.log(para3)

// let arr=[23,45,54,55,2,333,4]
// arr.forEach((ele)=>console.log(ele))

// const para=document.querySelector('para')
// para.textcontent="This is a updated paragraph"
// para.style.color="red"
// console.log(para)

// const container=document.querySelector(".container")
// container.innerHTML="<h1>This is a heading"
// console.log(container)

// const btn=document.querySelector('.submit')
// btn.classList.add("btn")
// btn.classList.remove("btn")
// btn.classList.toggle('btn')

// function print(){
//     console.log("Hello you have clicked the button")
// }

// btn.addEventListener('click', print)
// btn.addEventListener('click', ()=>console.log("Hello you have clicked the btn"))
// btn.removeEventListener('click', print)

// const click=document.querySelector('#click')
// const stop=document.querySelector('#stop')

// function Message(event){
//     console.log(event.key)
//     console.log("Hello you have clicked the button")
// }

// click.addEventListener('keyup', Message)
// stop.addEventListener('click', ()=>{
//     console.log("You have stopped the button")
//     click.removeEventListener('keyup', Message)
// })

// const form=document.querySelector('form')
// form.addEventListener('submit', (event)=>{
//     event.preventDefault()
//     console.log("Form Submitted")
// })

// const div=document.querySelector('.container')
// const div2=document.querySelector('outer')
// const btn=document.querySelector('button')

// div.addEventListener('click', ()=>{console.log("Clicked the div")}, true)
// div2.addEventListener('click', ()=>{console.log("Clicked the outer div")}, true)
// btn.addEventListener('click', ()=>{console.log("Clicked the button")}, true)

// console.log("Hello Everyone")

// console.log(a)
// //console.log(b)

// var a=678
// let b=567

// console.log(a)
// console.log(b)

// function print(){
//     let c=63
//     console.log(c)
//     console.log("Inside fn")
// }

// print()

// greet()
//console.log(message)
//console.log(d)
//debugger


// function first(){
//     Second()
// }

// function second(){
//     third()
// }

// function third(){
//     console.trace()
// }

// first()


// setTimeout(()=>{
//     alert("After 3second")
// }, 3*1000)

// const timerID=setInterval(()=>{
//     console.log("After 3 sec")
// },1000)
// console.log(timerID)
// setTimeout(()=>{
//     clearInterval(timerID)
// }, 10*1000)

// let count=1
// const timerID=setInterval(()=>{
//     if(count===10)clearInterval(timerID)
//     console.log(count)
//     count+=1
// },1000)


// console.log("Before timeout")
// setTimeout(()=>{
//     console.log("Inside timeout")
// },0)
// console.log("After timeout")


// const name=document.querySelector("#name")
// const btn=document.querySelector(".btn")
// const list=document.querySelector(".list")


// btn.addEventListener('click', ()=>{
//     if(name.value==="")return

//     const li=document.createElement('li')
//     const dlt=document.createElement('button')
    
//     dlt.innerText="Delete"
//     li.innerText=name.value;

//     dlt.addEventListener('click', ()=>{
//         list.removeChild(li)
//     })

//     list.appendChild(li)
//     li.appendChild(dlt)
    
//     name.value=""
// })

// console.log("Before timeout")
// setTimeout(()=>{
//     console.log("Inside the timeout")
// },0)
// console.log("After the timeout")

// function greet(callback){         
//     setTimeout(()=>{
//         console.log("Hello Students")
//         callback(45)
//     }, 2000)
// }

// function print(num){      
//     console.log("Total students are",num)
// }

// greet(print)


// console.log("Starting homework.....")

// setTimeout(()=>{
//     console.log("Homework done!")
//     console.log("Starting dinner.....")

//     setTimeout(()=>{
//         console.log("Dinner done!")
//         console.log("Getting ready to go out.....")

//         setTimeout(()=>{
//             console.log("Going to the playground!")
//         }, 1000)
//     }, 1500)
// }, 2000)


// function finishHomework(callback){
//     console.log("Starting homework.....")
//     setTimeout(()=>{
//         console.log("Homework done!")
//         callback()
//     },2000)
// }

// function eatDinner(callback){
//     console.log("Starting dinner.....")
//     setTimeout(()=>{
//         console.log("Dinner done!")
//         callback()
//     },1500)
// }

// function goToPlayground(){
//     console.log("Going to the playground")
// }

// finishHomework(()=>{
//     eatDinner(()=>{
//         goToPlayground()
//     })
// })


// const p=new Promise((res, rej)=>{
//     let done=false
//     setTimeout(()=>{
//         if(done){
//         res("Work is done")
//         }else{
//         rej("Work is not done")
//         }
//     },5000)
// })

// p.then((msg)=>{
//     console.log(msg)
// }).catch((err)=>{
//     console.log(err)
// }).finally(()=>{
//     console.log("Finally Block")
// })
// doHomework().then((msg)=>{
//     console.log(msg)
//     return eatDinner()
// }).then((msg)=>{
//     console.log(msg)
//     return gotoPlayground()
// }).then((msg)=>{
//     console.log(msg)
// }).catch((err)=>{
//     console.log(err)
// }).finally(()=>{
//     console.log("Go to sleep")
// })
// function orderFood(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             console.log("Food Ordered")
//             res()
//         },2000)
//     })
// }
// function prepareFood(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             console.log("Food Prepared")
//             res()
//         },2000)
//     })
// }
// function deliverFood(){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             console.log("Food Delivered")
//             res()
//         },2000)
//     })
// }
// async function order(){
//     await orderFood()
//     await prepareFood()
//     await deliverFood()
// }
// order()
// console.log("First Line")
// try{
//     let sample=234
//     console.log(sample)
//     console.log("Line after sample")
// }catch(e){
//     console.log(e)
//     let age=16
//     if(age<18){
//         throw new Error("You are not eligible to vote")

// }catch(e){
//     console.warn(e)
//     console.log("Last Line")
// }


// async function getData(){
//     try{
//         const response=await fetch("https://dummyjson.com/products/200")
//         if(response.ok==false){
//             throw new Error("Something went wrong")
//         }
//         const data=await response.json()
//         console.log(data)
//         // console.log(data.products[0].title)
//         data.products.forEach((products)=>{
//             console.log(products.title)
//         })
//     }catch(err){
//         console.log(err)
//     }finally{
//         console.log("Finally block")
//     }
// }
// getData()

// async function sendData(){ 
//     const response=await fetch("https://dummyjson.com/products/add",{ 
//         method: 'POST',
//         headers:{
//             "Content-Type":"application/json"
//         },
//         body:JSON.stringify({
//             title:"New Product" ,
//             description:"This is a new product",
//             price:100,
//             discountPercentage:10,
//             rating:4.5,
//             stock:50, 
//             brand:"ABC",
//             category:"Electronics"
//         })
//     })

//     const data = await response.json()
//     console.log(data)

// }

// sendData()

localStorage.setItem("name","Alex")
localStorage.setItem("age",45)

console.log(localStorage.getItem("name"))
console.log(localStorage.getItem("age"))

localStorage.setItem("name","John")

localStorage.removeItem("name")
console.log(localStorage.getItem("name"))

console.log(sessionStorage.getItem("name"))
console.log(sessionStorage.getItem("age"))






 