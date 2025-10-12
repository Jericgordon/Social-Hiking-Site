function fetchProfileData() {
  const userPostFetcher = {};

  userPostFetcher.debug = true;
  userPostFetcher.body = document.getElementById("postHolder");

  //this is really for style; it's just the leading to the chain of events that will get the data
  //from the API and post it on this page.
  userPostFetcher.go = async () => {
    userPostFetcher.getJson();
  };

  //call the API and ask for posts
  userPostFetcher.getJson = async () => {
    if (userPostFetcher.debug) {
      console.log("Calling /api/my-posts");
    }
    const res = await fetch("/api/my-posts");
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

  userPostFetcher.postBodyFiller = (json) => {
    if (userPostFetcher.debug) {
      console.log("inserting data", json);
    }
    const code = `<div class="card-body">
                <div class="card-title hstack">
                    <h5 class="hike-title flex-grow-1">${json.Trail_Name}</h5>
                    <h6 class="milage">${json.Mileage}mi</h6>
                    <div class="rating">
                        ${userPostFetcher.putStarValueText(json.Star_Rating)}
                    </div>
                    <a class="map-link" href="/external/gmaps"><span class="material-symbols-outlined">map</span></a>
                    
                </div>
                <div class="card-middle card-title hstack">
                    <h6 class="difficulty flex-grow-1">${json.Difficulty}</h5>
                    <h6 class="time">${json.Time_Taken}</h6>
                </div>
                <p class="card-text">${json.Description}</p>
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

console.log("hi");

const hermes = fetchDataFromAPIAndPostToPage();

hermes.go();
