// Open modal with specific video
function openModal(videoId) {
  let modal = document.getElementById("videoModal");
  let video = document.getElementById("ytVideo");

  video.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";
  modal.style.display = "block";
}

// Close modal
function closeModal() {
  let modal = document.getElementById("videoModal");
  let video = document.getElementById("ytVideo");

  modal.style.display = "none";
  video.src = ""; // stop video
}

// Close when clicking outside modal content
window.onclick = function(event) {
  let modal = document.getElementById("videoModal");
  if (event.target === modal) {
    closeModal();
  }
}

// Comment posting
function postComment() {
  let textarea = document.querySelector(".comments textarea");
  let commentList = document.getElementById("commentList");

  if (textarea.value.trim() !== "") {
    let newComment = document.createElement("p");
    newComment.textContent = textarea.value;
    commentList.appendChild(newComment);
    textarea.value = "";
  }
}


 const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");
    const pageContent = document.getElementById("pageContent");

    function highlightText(query) {
      // Remove old highlights
      let text = pageContent.innerHTML.replace(/<mark>|<\/mark>/g, "");
      if (query) {
        let regex = new RegExp(`(${query})`, "gi");
        text = text.replace(regex, "<mark>$1</mark>");
      }
      pageContent.innerHTML = text;
    }

    // On button click
    searchBtn.addEventListener("click", () => {
      highlightText(searchInput.value.trim());
    });

    // On "Enter" key
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        highlightText(searchInput.value.trim());
      }
    });