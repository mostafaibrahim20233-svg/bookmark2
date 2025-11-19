var siteName = document.getElementById('siteName');
var siteUrl = document.getElementById('siteUrl');
var bookmark = [];
var date = document.getElementById('date');
var nameError = document.getElementById('nameError');
var urlError = document.getElementById('urlError');



 var urlReg = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/;




function createWeb() {

    if(!isValidInput()) return ;
 

    var website = {
        siteName: siteName.value,
        siteUrl: siteUrl.value
    }


    bookmark.push(website)
    console.log(bookmark);
    clearInput()
    display()

}

function clearInput() {
    siteName.value = '';
    siteUrl.value = '';

    siteName.style.boxShadow = "";
    siteUrl.style.boxShadow = "";


}


function display() {

    var cartona = ``

    for (var i = 0; i < bookmark.length; i++) {

        cartona += `<tr>
                    <td class="py-3">${i + 1}</td>
                    <td>${bookmark[i].siteName}</td>
                    <td><a target="_blank" href="${bookmark[i].siteUrl}"><button class="btn bg-success text-light"><i class="fa-regular fa-eye btn-eye pe-1" style="color: #ffffff;"></i></button></a></td>
                    <td><button onclick="deleteDate(${i})" class="btn bg-danger text-light "><i class="fa-regular fa-trash-can btn-delete"
                                style="color: #ffffff;"></i></button></td>
                        </tr>`

    }

    date.innerHTML = cartona

}


function deleteDate(elementIndex) {

    bookmark.splice(elementIndex, 1)
    display()


}


    siteName.addEventListener('input', function () {
    if (siteName.value.length < 3) {
        siteName.style.boxShadow = "0 0 5px red";
        nameError.textContent = 'Site name must contain at least 3 characters';
    } else {
        siteName.style.borderColor = "green";
        siteName.style.boxShadow = "0 0 5px green";
        nameError.textContent = "";
    }
})
siteUrl.addEventListener('input', function () {
   
    if (!urlReg.test(siteUrl.value)) {
        siteUrl.style.boxShadow = "0 0 5px red";
        urlError.textContent = 'Site URL must be a valid one'
    } else {
        siteUrl.style.borderColor = 'green';
        siteUrl.style.boxShadow = "0 0 5px green";
        urlError.textContent = ''
    }
});


function isValidInput() {
    let valid = true;

    if(siteName.value.length < 3){
        siteName.style.boxShadow = "0 0 5px red";
        nameError.textContent = "Site name must contain at least 3 characters";
        window.alert('Site name must contain at least 3 characters')
        valid = false;
    }

    if(!urlReg.test(siteUrl.value)){
        siteUrl.style.boxShadow = "0 0 5px red";
        urlError.textContent = "Site URL must be a valid one";
        window.alert('Site URL must be a valid one')
        valid = false;
    }

    return valid;
}
