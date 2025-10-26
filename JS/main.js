var siteNameInput = document.getElementById("siteNameInput");
var siteUrlInput = document.getElementById("siteUrlInput");
var siteLogoInput = document.getElementById("siteLogoInput");
var Bookmarks = []
var BookmarkRow = document.getElementById('BookmarkRow');

if (localStorage.getItem("Bookmarks")) {
    Bookmarks = JSON.parse(localStorage.getItem("Bookmarks"))
    displayBookMark()
}

function showInvalidModal() {
    const modal = new bootstrap.Modal(document.getElementById('invalidModal'));
    modal.show();
}
function checkvalidToAdd() {
    if (checkValid(siteNameInput) &&
        checkValid(siteUrlInput) &&
        checkValid(siteLogoInput)) {
        addBookMark();

    } else {
        showInvalidModal();

    }
}

function addBookMark() {
    var Bookmark = {
        Name: siteNameInput.value,
        Url: siteUrlInput.value,
        Logo: siteLogoInput.value
    }
    Bookmarks.push(Bookmark);

    displayBookMark();
    localStorage.setItem("Bookmarks", JSON.stringify(Bookmarks))
    clearInputs();
}
function displayBookMark() {
    var container = ''
    for (var i = 0; i < Bookmarks.length; i++) {
        console.log(Bookmarks[i].Name, Bookmarks[i].Url)
        var image = Bookmarks[i].Logo.split('\\');
        container += `<div class="col-md-2 " >
                    <div class=" shadow bookmarkCard p-3 text-center" id="bookmarkCard" data-index= "${i}">
                    <button class="float-end border-0 bg-transparent" onclick="deleteBookmark(${i})"><i class="fa-solid fa-xmark"></i></button>
                    <img src="Images/${image[image.length - 1]}" alt="${Bookmarks[i].Name}" width="100" height="100" style="object-fit: contain " class="rounded-3 d-block m-auto">
                    <h3">${Bookmarks[i].Name}</h3>
                </div>
            </div>
        `
    }
    BookmarkRow.innerHTML = container;
}
function clearInputs() {
    siteNameInput.value = ""
    siteUrlInput.value = ""
    siteLogoInput.value = ""
    if (siteNameInput.classList.contains("is-valid")) {
        siteNameInput.classList.remove("is-valid")
    }
    if (siteUrlInput.classList.contains("is-valid")) {
        siteUrlInput.classList.remove("is-valid")
    }
    if (siteLogoInput.classList.contains("is-valid")) {
        siteLogoInput.classList.remove("is-valid")
    }
}

function deleteBookmark(index) {
    Bookmarks.splice(index, 1);
    displayBookMark();
    localStorage.setItem("Bookmarks", JSON.stringify(Bookmarks))
}


BookmarkRow.addEventListener('click', function (ev) {
    var card = ev.target.closest('.bookmarkCard');
    if (!card) return;
    var index = card.dataset.index;
    var bookmark = Bookmarks[index];
    if (!bookmark) return; 
    window.open(bookmark.Url, "_blank");
})

function checkValid(element) {
    if (element.type === "file") {
        const file = element.files[0];
        const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
            element.classList.add("is-invalid");
            element.classList.remove("is-valid");
            return false;
        }
        element.classList.remove("is-invalid");
        element.classList.add("is-valid");
        return true;
    }

    var regex = new RegExp(element.dataset.regex);

    if (!regex.test(element.value)) {
        element.classList.add("is-invalid");
        return false;
    } else {
        if (element.classList.contains("is-invalid")) {
            element.classList.replace("is-invalid", "is-valid")
        }
        element.classList.add("is-valid");
        return true;

    }

}
siteNameInput.addEventListener("keypress", function () {
    checkValid(siteNameInput)
})
siteUrlInput.addEventListener("keypress", function () {
    checkValid(siteUrlInput)
})
siteLogoInput.addEventListener("change", function () {
    checkValid(siteLogoInput)
})

