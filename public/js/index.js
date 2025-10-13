function fetchDataFromAPIAndPostToPage() {
  const postFetcher = {};

  postFetcher.debug = true;
  postFetcher.body = document.getElementById("postHolder");

  //this is really for style; it's just the leading to the chain of events that will get the data
  //from the API and post it on this page.
  postFetcher.go = async () => {
    postFetcher.getJson();
  };

  //call the API and ask for posts
  postFetcher.getJson = async (params = {pageNumber:0}) => {
    if (postFetcher.debug) {
      console.log("Calling Json");
    }
    console.log(`calling /api/posts${new URLSearchParams(params)}`);
    const res = await fetch("/api/posts?" + new URLSearchParams(params));
    if (!res.ok) {
      console.error("Failed to fetch posts");
    }

    //convert to JSON
    const data = await res.json();
    const posts = data.posts || data;
    if (postFetcher.debug) {
      console.log("recieved Data", posts);
    }
    for (let i = 0; i < posts.length; i++) {
      postFetcher.postJsonToLocalPage(posts[i]);
      if (postFetcher.debug) {
        console.log("logging post", posts[i]);
      }
    }
    return posts.length;
  };

  //serve posts to local page.
  postFetcher.postJsonToLocalPage = async (json) => {
    let newPost = document.createElement("div");
    newPost.classList.add("card", "review");
    newPost.innerHTML = postFetcher.postBodyFiller(json);
    postFetcher.body.appendChild(newPost);
  };

  postFetcher.postBodyFiller = (json) => {
    if (postFetcher.debug) {
      console.log("inserting data", json);
    }
    const code = `<div class="card-body">
                <div class="card-title hstack">
                    <h5 class="hike-title flex-grow-1">${json.hikeTitle}</h5>
                    <h6 class="milage">${json.milage}mi</h6>
                    <div class="rating">
                        ${postFetcher.putStarValueText(json.rating)}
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

  postFetcher.putStarValueText = (number_of_stars) => {
    let final_string = "";
    for (let i = 0; i < Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star-fill"></i>`;
    }
    for (let i = 0; i < 5 - Math.round(number_of_stars); i++) {
      final_string += `<i class="star bi bi-star"></i>`;
    }
    return final_string;
  };
  return postFetcher;
}



function pageListeners() {
  const me = {};
  me.fetching = false;
  me.resultsCalledOnce = false;
  me.resultsExhausted = false;
  me.pageNumber = 0;
  me.setUpAllListeners = () => {
    me.setupEndlessScroll();
  };
  me.postFetcher = fetchDataFromAPIAndPostToPage();


  me.callForResults = async (pageNumber = 0) => {
    me.fetching = true;
    const params = {};
    params.pagenumber = pageNumber;
    const len = await me.postFetcher.getJson(params);
    console.log("len recieved",len);
    if (len < 10) {
      me.resultsExhausted = true;
    }
    me.fetching = false;
  };

  me.setupEndlessScroll = () => {
    console.log("setupEndlessScroll");
    window.addEventListener("scroll", () => {
        console.log("Scrolling");
      if (me.isTimetoCallMoreResults()) {
        console.log("calling for more results");
        me.callForResults(me.pageNumber);
        me.pageNumber++;
      }
    });
    if (me.isTimetoCallMoreResults()) {
        console.log("calling for more results");
        
        me.callForResults(me.pageNumber);
        me.pageNumber++;
    }
  };

  me.isTimetoCallMoreResults = () => {
    //check if we have an active query and we're not actively getting a new thing
    if (!me.resultsCalledOnce) {
        me.resultsCalledOnce = true;
      return true;
    }
    if (me.fetching) {
      return false;
    }
    if (me.resultsExhausted) {
      return false;
    }
    //return if we're near the bottom
    return (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 100
    );
  };

  return me;
}

const listeners = pageListeners();
listeners.setUpAllListeners();