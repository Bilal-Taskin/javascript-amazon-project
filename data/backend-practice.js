const xhr = new XMLHttpRequest();

xhr.addEventListener('load', ()=>{
    console.log(xhr.response); 
});
xhr.open('GET', 'http://supersimplebackend.dev')//this take two parametres. First one is what type of http message to send(Get, Post, Delete, Put). Second parametre tells to computer where to send  this HTTP message. We can send message to any computer that's connected to the internet  now to locate another computer on the internet. We need to use URL(Uniform resource locator). İy is kind of address, but for the internet, help us locate another computer on the internet. 

xhr.send(); //send is asynschoronus and that means it is not wait to any code for finish.
//xhr.response()  there is a problem. When we send request to the backendit takes time for the request  to travel across the ınternet