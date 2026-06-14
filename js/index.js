// 1. المتغيرات 
var nameInputList = document.getElementById("nameInput");
var numberInputList = document.getElementById("numberInput");
var emailInputList = document.getElementById("emailInput");
var addressInputList = document.getElementById("addressInput");
var groupInputList = document.getElementById("groupInput");
var noteInputList = document.getElementById("noteInput");
var favoriteInputList = document.getElementById("favoriteInput");
var emergencyInputList = document.getElementById("emergencyInput");

var totalcontacts = document.getElementById("total");
var totalFav = document.getElementById("totalFavo");
var totalEmer = document.getElementById("totalEmer");
var favoriteConta = document.getElementById("favoriteCont");
var emerConta = document.getElementById("emerCont");

var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate");

var currentIndex = -1;
var listOfPhone = [];


if (localStorage.getItem("list")) {
    listOfPhone = JSON.parse(localStorage.getItem("list"));
    displayPhone();
}


function addPhone() {
    var contact = {
        names: nameInputList.value,
        number: numberInputList.value,
        email: emailInputList.value,
        address: addressInputList.value,
        group: groupInputList.value,
        note: noteInputList.value,
        favorite: favoriteInputList.checked,
        emergency: emergencyInputList.checked
    };

    listOfPhone.push(contact);
    saveAndRefresh();
    clearInouts();

    
    var myModal = bootstrap.Modal.getInstance(document.getElementById('staticBackdrop'));
    if (myModal) myModal.hide();
}


function Updateproducts() {
    listOfPhone[currentIndex] = {
        names: nameInputList.value,
        number: numberInputList.value,
        email: emailInputList.value,
        address: addressInputList.value,
        group: groupInputList.value,
        note: noteInputList.value,
        favorite: favoriteInputList.checked,
        emergency: emergencyInputList.checked
    };
    
    saveAndRefresh();
    clearInouts();
    

    btnAdd.classList.remove("d-none");
    btnUpdate.classList.add("d-none");

    var myModal = bootstrap.Modal.getInstance(document.getElementById('staticBackdrop'));
    if (myModal) myModal.hide();
}

function displayPhone() {
    var listDisplay = "";
    var totalFavorite = 0;
    var totalEmergency = 0;
    var favoriteContHTML = "";
    var emerContHTML = "";

    for (var i = 0; i < listOfPhone.length; i++) {
        var item = listOfPhone[i];
        listDisplay += renderContactCard(item, i);

        if (item.favorite) {
            totalFavorite++;
            favoriteContHTML += renderSmallCard(item);
        }
        if (item.emergency) {
            totalEmergency++;
            emerContHTML += renderSmallCard(item);
        }
    }

    document.getElementById("contact-info").innerHTML = listDisplay;
    totalcontacts.innerHTML = listOfPhone.length;
    totalFav.innerHTML = totalFavorite;
    totalEmer.innerHTML = totalEmergency;
    favoriteConta.innerHTML = favoriteContHTML;
    emerConta.innerHTML = emerContHTML;
}


function renderContactCard(item, i) {
    return `
        <div class="contact-w bg-white p-4 border border-1 rounded-4 mb-3">
            <div class="d-flex align-content-center mb-3">
                <i class="fs-5 bg-primary text-white rounded-4 py-2 px-4 me-3">${item.names ? item.names[0].toUpperCase() : '?'}</i>
                <div>
                    <p class="mb-0 fw-bold">${item.names}</p>
                    <i class="fa-solid fa-phone text-success me-2"></i><span>${item.number}</span>
                </div>
            </div>
            <div class="d-flex flex-column row-gap-2">
                <div><i class="fa-solid fa-envelope text-primary me-2"></i><span>${item.email}</span></div>
                <div><i class="fa-solid fa-location-dot text-success me-2"></i><span>${item.address}</span></div>
                <div>
                    <span class="badge bg-primary-subtle text-primary">${item.group}</span>
                    ${item.favorite ? `<span class="badge bg-warning-subtle text-warning ms-2"><i class="fa-solid fa-star"></i> Favorite</span>` : ""}
                    ${item.emergency ? `<span class="badge bg-danger-subtle text-danger ms-2"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>` : ""}
                </div>
            </div>
            <hr>
            <div class="d-flex justify-content-end gap-2">
                <button onclick="toggleFavorite(${i})" class="btn btn-sm ${item.favorite ? 'btn-warning' : 'btn-outline-warning'}">
                    <i class="fa-solid fa-star"></i>
                </button>
                
                <button onclick="toggleEmergency(${i})" class="btn btn-sm ${item.emergency ? 'btn-danger' : 'btn-outline-danger'}">
                    <i class="fa-solid fa-heart-pulse"></i>
                </button>

                <button onclick="fillInputData(${i})" class="btn btn-sm btn-light" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                    <i class="fa-solid fa-pencil text-secondary"></i>
                </button>
                
                <button onclick="deleteItem(${i})" class="btn btn-sm btn-light">
                    <i class="fa-solid fa-trash text-danger"></i>
                </button>
            </div>
        </div>`;
}

function renderSmallCard(item) {
    return `
        <div class="d-flex justify-content-start w-100 bg-light p-2 rounded-2 align-items-center mb-2">
            <i class="fs-6 bg-primary text-white rounded-2 py-1 px-2 me-2">${item.names ? item.names[0].toUpperCase() : '?'}</i>
            <div>
                <p class="mb-0 small fw-bold">${item.names}</p>
                <span class="text-secondary small">${item.number}</span>
            </div>
        </div>`;
}


function saveAndRefresh() {
    localStorage.setItem("list", JSON.stringify(listOfPhone));
    displayPhone();
}

function clearInouts() {
    nameInputList.value = "";
    numberInputList.value = "";
    emailInputList.value = "";
    addressInputList.value = "";
    groupInputList.value = "";
    noteInputList.value = "";
    favoriteInputList.checked = false;
    emergencyInputList.checked = false;
    nameInputList.classList.remove("is-valid", "is-invalid");
    
    
    btnAdd.classList.remove("d-none");
    btnUpdate.classList.add("d-none");
}

function deleteItem(index) {
    listOfPhone.splice(index, 1);
    saveAndRefresh();
}

function fillInputData(index) {
    currentIndex = index;
    var item = listOfPhone[index];
    nameInputList.value = item.names;
    numberInputList.value = item.number;
    emailInputList.value = item.email;
    addressInputList.value = item.address;
    groupInputList.value = item.group;
    noteInputList.value = item.note;
    favoriteInputList.checked = item.favorite;
    emergencyInputList.checked = item.emergency;

    btnAdd.classList.add("d-none");
    btnUpdate.classList.remove("d-none");
}

function inputSearches() {
    var searchWord = document.getElementById("inputSearh").value.toLowerCase();
    var allPhoneSearched = "";
    for (var i = 0; i < listOfPhone.length; i++) {
        if (listOfPhone[i].names.toLowerCase().includes(searchWord) || 
            listOfPhone[i].number.includes(searchWord)) {
            allPhoneSearched += renderContactCard(listOfPhone[i], i);
        }
    }
    document.getElementById("contact-info").innerHTML = allPhoneSearched;
}

nameInputList.addEventListener("input", function() {
    if (nameInputList.value.length < 3) {
        nameInputList.classList.add("is-invalid");
        nameInputList.classList.remove("is-valid");
    } else {
        nameInputList.classList.remove("is-invalid");
        nameInputList.classList.add("is-valid");
    }
});






function toggleFavorite(index) {
    listOfPhone[index].favorite = !listOfPhone[index].favorite;
    saveAndRefresh();
}

function toggleEmergency(index) {
    listOfPhone[index].emergency = !listOfPhone[index].emergency;
    saveAndRefresh();
}