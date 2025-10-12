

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
        return posts.trails.length || 0;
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
        const placeInfo = {};
        placeInfo.xcor = json.geometry.coordinates[0][0];
        placeInfo.ycor = json.geometry.coordinates[0][1];
        console.log(placeInfo);
        const code = 
        `  <div class="card-body">
                <div class="card-title hstack">
                    <h5 class="hike-title flex-grow-1">${json.properties.name}</h5>
                    <h6 class="milage">${json.properties.length_mi_}mi</h6>
                    <a class="map-link" href="/external/gmaps?${new URLSearchParams(placeInfo)}"><span class="material-symbols-outlined">map</span></a>
                </div>
            </div>`
        return code;
    }

    return postFetcher;
}

function pageListeners (){
    const me = {};
    me.fetching = false;
    me.resultsCalledOnce = false;
    me.resultsExhausted = false;
    me.pageNumber = 0;
    me.setUpAllListeners = ()  =>{
        me.setupGradationButtons();
        me.setupSubmitButton();
        me.setupEndlessScroll();
    }
    me.postFetcher = fetchDataFromAPIAndPostToPage();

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
    me.setupSubmitButton = () =>{
        const submitButton = document.getElementById("searchButton");
        const postHolder = document.getElementById("postHolder");

        submitButton.addEventListener("click",async () => {
            me.resultsCalledOnce = true;
            me.resultsExhausted = false;
            postHolder.innerHTML = "";
            me.callForResults();
        })
    }

    me.callForResults= async (pageNumber=0) => {
        me.fetching = true;
        const params = {};
        params.pagenumber = pageNumber;
        params.milestype = (document.getElementById("gte").classList.contains("active")) ? "gte": "lte";
        params.miles = document.getElementById("milage").value;
        params.trailname = document.getElementById("trailName").value;
        const len = await me.postFetcher.getJson(params);
        if (len< 10){
            me.resultsExhausted = true;
        }
        me.fetching = false;
    }

    me.setupEndlessScroll = () =>{
    window.addEventListener("scroll", () => {
        if (me.isTimetoCallMoreResults()){
            console.log("calling for more results");
            me.pageNumber++;
            me.callForResults(me.pageNumber);
        }
    })

    }

    me.isTimetoCallMoreResults = () => {
    //check if we have an active query and we're not actively getting a new thing
    if (!me.resultsCalledOnce){
        return false;
    }
    if (me.fetching){
        return false;
    }
    if (me.resultsExhausted) {
        return false;
    }
    //return if we're near the bottom
    return window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
    
    }


    return me;
}


const listeners = pageListeners();
listeners.setUpAllListeners();


// console.log("start")
// hermes.go();
// console.log("end")