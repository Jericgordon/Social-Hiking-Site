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
      userPostFetcher.body.innerHTML = `<div class="card border border-danger">
                                          <div class="card-body">
                                            <div class="card-title hstack">
                                              <h5 class="hike-title flex-grow-1">Please log in to see your posts</h5>
                                            </div>
                                          </div>
                                        </div>`;
      return;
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
    const newPost = document.createElement("div");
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
                <div class="text-start hstack">
                <form action="/posts/delete" method="POST">
                  <input type=text hidden name="postID" value=${json._id}>
                  
                    <button type="submit">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
                          <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
                      </svg> 
                    </button>
                  
                  </form>
                     <button type="button" data-bs-toggle="modal" data-bs-target="#${json._id}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                        <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                      </svg>
                    </button> 
                      <div class="modal" id="${json._id}" tabindex="-1" aria-labelledby="NewPostCreation" aria-hidden="true">
                        <div class="modal-dialog">
                          <div class="modal-content">
                            <div class="modal-header">
                              <h5 class="modal-title">Create New Post</h5>
                              <button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                              <form action="/posts/edit" method="post">
                                <div class="mb-2 hstack">
                                  <input name="postID" hidden value="${json._id}">
                                  <input name="hikeTitle" required type="text" class="form-control flex-grow-1" id="HikeName" placeholder="Hike Name" value="${json.hikeTitle}">
                                  <div class="input-group">
                                    <input name="milage" required type="number" class="form-control" id="milage" placeholder="Milage" value="${json.milage}">
                                    <span class="input-group-text">mi</span>
                                  </div>
                                </div>
                                <div class="input-group mb-2">
                                    <span class="input-group-text" >rating</span>
                                    <input name="rating" required type="number" min="0" max="5" class="form-control" id="milage" placeholder="?/5" value="${json.rating}">
                                  </div>
                              <div class="input-group mb-2">
                                <span class="input-group-text">description</span>
                                <textarea name="description" class="form-control" aria-label="With textarea" placeholder="How was it out there?">${json.description}</textarea>
                              </div>
                              <input type="text" hidden="true" aria-hidden="true" name="user" value="anon">
                              <input type="text" hidden="true" aria-hidden="true" name="trailid" value="0">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Nevermind</button>
                                <button type="submit" class="btn btn-primary">Post!</button>
                              </form>
                            </div>
                          </div>
                        </div>
                      </div>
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
      document.querySelector("#stats-container").style.display = "none";
      return;
    }
    const data = await res.json();
    const posts = data.posts || data;
    const totalPosts = posts.length;

    let totalDistance = 0;
    for (let i = 0; i < posts.length; i++) {
      totalDistance += posts[i].milage || 0;
    }
    document.querySelector("#stats-container").style.display = "block";
    document.querySelector("#total-posts").textContent = "Posts: " + totalPosts;
    document.querySelector("#total-distance").textContent =
      "Distance: " + totalDistance + " miles";
  } catch (error) {
    console.error("Profile stats error:", error);
  }
}

updateProfileStats();
