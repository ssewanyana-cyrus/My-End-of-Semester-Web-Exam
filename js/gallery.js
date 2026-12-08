const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewer-image");

document.querySelectorAll(".photo img").forEach(function (photo) {
  photo.parentElement.addEventListener("click", function () {
    viewerImage.src = photo.src;
    viewerImage.alt = photo.alt;
    viewer.showModal();
  });
});

document.getElementById("viewer-close").addEventListener("click", function () {
  viewer.close();
});
