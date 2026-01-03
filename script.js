let imageUpload = document.getElementById("imageUpload");
let preview = document.getElementById("preview");

if (localStorage.getItem("profileImage")) {
    preview.src = localStorage.getItem("profileImage");
}

imageUpload.addEventListener("change", function () {
    let file = imageUpload.files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function () {
            preview.src = reader.result;
            localStorage.setItem("profileImage", reader.result);
        };

        reader.readAsDataURL(file);
    }
});
