const cl = console.log;
const spinner = document.getElementById('spinner')
const inputform = document.getElementById('inputform')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const addpost = document.getElementById('addpost')
const updatepost = document.getElementById('updatepost')


let postArr =[]

let base_url =`https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app`


function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}
function getconfirmation(msg){
 return Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
    })
}

function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}

function fetchposts(){
    spinner.classList.remove('d-none')

    let post_url =`${base_url}/posts.json`

    fetch(post_url,{
        method :'GET',
        body : null,
        headers :{
            "content-type" : "Application/json",
            Auth : "TOKEN JS"
        }
    })
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
        for (const key in data) {
          postArr.unshift({...data[key],id:key})
        }

        createPosts(postArr)
    })
    .catch((err) =>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })

}
fetchposts()
function createPosts(arr){
    let result =``
    arr.forEach(ele => {
        result +=`<div class="col-md-3 my-4" id=${ele.id}>
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">
							<h2>${ele.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">
								${ele.body}
							</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-sm btn-success" onclick="onEdit('${ele.id}')">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="onRemove('${ele.id}')">Remove</button>
						</div>
					</div>
				</div>`
    });
    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.innerHTML = result
    tooltip()
}

function onsubmithandl(ele){
    spinner.classList.remove('d-none')
    ele.preventDefault()

    let newPost ={
        title : title.value,
        body : body.value,
        userId : userId.value
    }
    let post_url =`${base_url}/posts.json`

    fetch(post_url,{
        method : 'POST',
        body : JSON.stringify(newPost),
        headers :{
            "content-type" : "Application/json",
            Auth : "Token Js"
        }
    })
    .then((res) =>{
        return res.json()
    })
    .then((data) =>{
        newPost.id = data.name
        createNewCard(newPost)
    })
    .catch((err) =>{
        snackbar(err,'error')
    })
    .finally(() =>{
        spinner.classList.add('d-none')
    })
}

function createNewCard(res){
    let div = document.createElement('div')
    div.className = `col-md-3 my-4`
    div.id = res.id
    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.title}">
							<h2>${res.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">
								${res.body}
							</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-sm btn-success" onclick="onEdit('${res.id}')">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="onRemove('${res.id}')">Remove</button>
						</div>
					</div>`
    
    const cardcontainer = document.getElementById('cardcontainer')
    cardcontainer.prepend(div)
    inputform.reset()
     tooltip()
    snackbar(`The New Post With Id ${res.id} Is Added Successfully!!`,'success')
}

function onEdit(id){
    let editId = id
    localStorage.setItem('EditId',editId)

    let editUrl  = `${base_url}/posts/${editId}.json`

    fetch(editUrl,{
        method : 'GET',
        body : null,
        headers : {
            "content-type" : "Application/json",
            Auth : "Token js"
        }
    })
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
        patchdata(data)
    })
    .catch((err)=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}
function patchdata(res){
    title.value = res.title
    body.value = res.body
    userId.value = res.userId

    addpost.classList.add('d-none')
    updatepost.classList.remove('d-none')

    inputform.scrollIntoView({
        behavior : 'smooth',
        block : 'start'
    })
}
function onupdatehandl(){
    spinner.classList.remove('d-none')

    let updateId = localStorage.getItem('EditId')

    let updateURl = `${base_url}/posts/${updateId}.json`

    let updateObj ={
        title : title.value,
        body : body.value,
        userId : userId.value,
        id : updateId
    }
    fetch(updateURl,{
        method : 'PUT',
        body : JSON.stringify(updateObj),
        headers : {
            "content-type" : "Application/json",
            Auth : "Token"
        }
    })
    .then((res)=>{
        return res.json()
    })
    .then((data)=>{
        updateOnui(data)
    })
    .catch((err)=>{
        snackbar(err,'error')
    })
    .finally(()=>{
        spinner.classList.add('d-none')
    })
}

function updateOnui(res){
    let div = document.getElementById(res.id)
    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.title}">
							<h2>${res.title}</h2>
						</div>
						<div class="card-body">
							<p class="font-italic">
								${res.body}
							</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-sm btn-success" onclick="onEdit('${res.id}')">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="onRemove('${res.id}')">Remove</button>
						</div>
					</div>`
    
    addpost.classList.remove('d-none')
    updatepost.classList.add('d-none')
    inputform.reset()
    
    div.scrollIntoView({
        behavior:'smooth',
        block :'center'
    })

    div.classList.add('highlight')

    setTimeout(() => {
        div.classList.remove('highlight')
    }, 4000);
}

function onRemove(id){
    let removeId = id
    getconfirmation(`Are You Sure You Want To Remove Post With Id ${removeId}?`)
        .then((result) => {
            if (result.isConfirmed){
                spinner.classList.remove('d-none')

                let removeUrl = `${base_url}/posts/${removeId}.json`
                fetch(removeUrl,{
                    method : 'DELETE',
                    body : null,
                    headers :{
                        "content-type" :"Application/json",
                        Auth : "Token js"
                    }
                })
                .then((res)=>{
                    return res.json()
                })
                .then((data)=>{
                    removeformUI(removeId)
                })
                .catch((err)=>{
                    snackbar(err,'error')
                })
                .finally(()=>{
                    spinner.classList.add('d-none')
                })
            }
        })
}

function removeformUI(id){

    document.getElementById(id).remove()

    snackbar(`The Post With Id ${id} Removed Successfully!!`,'success')

}

inputform.addEventListener('submit',onsubmithandl)
updatepost.addEventListener('click',onupdatehandl)