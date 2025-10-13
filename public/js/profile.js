function fetchProfileData() {
  const userPostFetcher = {};

  userPostFetcher.debug = true;
  userPostFetcher.body = document.querySelector("#postHolder");

  //this is really for style; it's just the leading to the chain of events that will get the data
  //from the API and post it on this page.
  userPostFetcher.go = async () => {
    userPostFetcher.getJson();
  };

  //call the API and ask for posts
  userPostFetcher.getJson = async () => {
    if (userPostFetcher.debug) {
      console.log("Calling /api/myPosts");
    }
    const res = await fetch("/api/myPosts");
    if (!res.ok) {
      console.error("Failed to fetch posts, please login");
    }

    //convert to JSON
    const data = await res.json();
    const posts = data.posts || data;
    if (userPostFetcher.debug) {
      console.log("recieved Data", posts);
    }
    for (let i = 0; i < posts.length; i++) {
      userPostFetcher.postJsonToLocalPage(posts[i]);
    }
  };

  //serve posts to local page.
  userPostFetcher.postJsonToLocalPage = async (json) => {
    let newPost = document.createElement("div");
    newPost.classList.add("card", "review");
    newPost.innerHTML = userPostFetcher.postBodyFiller(json);
    userPostFetcher.body.appendChild(newPost);
  };

  userPostFetcher.putStarValueText = (number_of_stars) => {
    let final_string = "";
    for (let i = 0; i < Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star-fill"></i>`;
    }
    for (let i = 0; i < 5 - Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star"></i>`;
    }
    return final_string;
  };

  userPostFetcher.postBodyFiller = (json) => {
    if (userPostFetcher.debug) {
      console.log("inserting data", json);
    }
    const code = `<div class="card-body">
                <div class="card-title hstack">
                    <h5 class="hike-title flex-grow-1">${json.hikeTitle}</h5>
                    <h6 class="milage">${json.milage}mi</h6>
                    <div class="rating">
                        ${userPostFetcher.putStarValueText(json.rating)}
                    </div>
                    <a class="map-link" href="/external/gmaps"><span class="material-symbols-outlined">map</span></a>
                    
                </div>
                <div class="card-middle card-title hstack">
                    <h6 class="difficulty flex-grow-1">review by ${json.user}</h5>
    
                </div>
                <p class="card-text">${json.description}</p>
            </div>`;
    return code;
  };

  userPostFetcher.putStarValueText = (number_of_stars) => {
    let final_string = "";
    for (let i = 0; i < Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star-fill"></i>`;
    }
    for (let i = 0; i < 5 - Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star"></i>`;
    }
    return final_string;
  };
  return userPostFetcher;
}

const hermes = fetchProfileData();
hermes.go();

// Edit profile logic
document
  .querySelector("#update-profile")
  .addEventListener("click", async () => {
    const display_name = document.querySelector("#display-name").value;
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const updateData = {};
    if (display_name) updateData.display_name = display_name;
    if (email) updateData.email = email;
    if (password) updateData.password = password;

    const response = await fetch("/api/update-profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
    });

    const result = await response.json();

    if (result.success) {
      alert("Profile updated!");
      window.location.href = "/profile.html";
    } else {
      alert(result.message);
    }
  });

// Delete profile logic
document
  .querySelector("#delete-profile")
  .addEventListener("click", async () => {
    try {
      const response = await fetch("/api/delete-profile", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      if (result.success) {
        alert("Profile deleted!");
        window.location.href = "/index.html";
      } else {
        alert(result.message);
      }
    } catch {
      console.error("Delete profile error");
    }
  });

// profile statistics
async function updateProfileStats() {
  try {
    const res = await fetch("/api/myPosts");
    if (!res.ok) {
      console.error("Failed to fetch posts, please login");
    }
    const data = await res.json();
    const posts = data.posts || data;
    const totalPosts = posts.length;

    
    let totalDistance = 0;
    for (let i = 0; i < posts.length; i++) {
      totalDistance += posts[i].milage || 0;
    }
    document.querySelector("#total-posts").textContent = "Posts: " + totalPosts;
    document.querySelector("#total-distance").textContent = "Distance: " + totalDistance + " miles";
  } catch (error) {
    console.error("Profile stats error:", error);
  }
}

updateProfileStats()