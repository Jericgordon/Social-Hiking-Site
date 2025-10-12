

function fetchDataFromAPIAndPostToPage(){
    const postFetcher = {};

    postFetcher.debug = true;
    postFetcher.body = document.getElementById("postHolder");

    //this is really for style; it's just the leading to the chain of events that will get the data
    //from the API and post it on this page.
    postFetcher.go = async ()=> {
        postFetcher.getJson();
        if (postFetcher.debug){console.log("Starting api call")}
    }

    //call the API and ask for posts
    postFetcher.getJson = async () => {
        if (postFetcher.debug){console.log("Calling Json")}
        const res = await fetch("/api/trails",{method:"POST",body: new URLSearchParams({trailName:"ridge",pagenumber:1})});
        if (!res.ok){
            console.error("Failed to fetch posts");
        }

        //convert to JSON
        const posts = await res.json();
        if (postFetcher.debug){console.log("recieved data",posts,"length",posts.trails.length)}
        for (let i = 0;i < posts.trails.length;i++){
            postFetcher.postJsonToLocalPage(posts.trails[i]);
            if (postFetcher.debug){console.log("logging post",posts.trails[i])}
        }
    }

    //serve posts to local page.
    postFetcher.postJsonToLocalPage = async (json) =>{
        if (postFetcher.debug){console.log("creating post", json)}
        let newPost = document.createElement('div');
        newPost.classList.add("card","trail-card");
        newPost.innerHTML = postFetcher.postBodyFiller(json);
        postFetcher.body.appendChild(newPost);
    }

    postFetcher.postBodyFiller = (json) => {
        if (postFetcher.debug){console.log("inserting data",json)}
        const code = 
        `  <div class="card-body">
                <div class="card-title hstack">
                    <h5 class="hike-title flex-grow-1">${json.properties.name}</h5>
                    <h6 class="milage">${json.properties.length_mi_}mi</h6>
                    <a class="map-link" href="/external/gmaps"><span class="material-symbols-outlined">map</span></a>
                </div>
            </div>`
        return code;
    }

    return postFetcher;
}


const hermes = fetchDataFromAPIAndPostToPage();

console.log("start")
hermes.go();
console.log("end")