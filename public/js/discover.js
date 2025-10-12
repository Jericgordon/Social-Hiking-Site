

function fetchDataFromAPIAndPostToPage(){
    const postFetcher = {};

    postFetcher.debug = true;
    postFetcher.body = document.getElementById("postHolder");

    //this is really for style; it's just the leading to the chain of events that will get the data
    //from the API and post it on this page.

    postFetcher.readQueries = () => {
        const trailNameField = document.getElementById("trailName").textContent;
        const miles = document.getElementById("milesNumber")
    }
    //call the API and ask for posts
    postFetcher.getJson = async (params = {trailname:"",miles:0,milestype:""}) => {
        console.log(params)
        if (postFetcher.debug){console.log("Calling Json")}
            
        const res = await fetch("/api/trails?" + new URLSearchParams(params));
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

function pageListeners (){
    const me = {};
    me.setUpAllListeners = (postFetcher)  =>{
        me.setupGradationButtons();
        me.setupSubmitButton(postFetcher);
    }

    me.setupGradationButtons = () => {
        const gte = document.getElementById("gte");
        const lte = document.getElementById("lte");
        gte.addEventListener("click", () => {
            gte.classList.add("active");
            if (lte.classList.contains("active")){
                lte.classList.remove("active");
            }
        });
        lte.addEventListener("click", () => {
            lte.classList.add("active");
            if (gte.classList.contains("active")){
                gte.classList.remove("active");
            }
        });
        

    }
    me.setupSubmitButton = (postFetcher) =>{
        const submitButton = document.getElementById("searchButton");
        const postHolder = document.getElementById("postHolder");

        submitButton.addEventListener("click", () => {
            postHolder.innerHTML = "";
            const params = {};
            params.milestype = (document.getElementById("gte").classList.contains("active")) ? "gte": "lte";
            params.miles = document.getElementById("milage").value;
            params.trailname = document.getElementById("trailName").value;
            postFetcher.getJson(params);
        
        })
    }


    return me;
}



const hermes = fetchDataFromAPIAndPostToPage();

const listeners = pageListeners();
listeners.setUpAllListeners(hermes);


// console.log("start")
// hermes.go();
// console.log("end")