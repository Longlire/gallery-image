function upDate(previewPic) {
    /* In this function you should 
       1) change the url for the background image of the div with the id = "image" 
       to the source file of the preview image*/
        console.log("focus/mouseover on: " + previewPic.alt);
    document.getElementById("image").style.backgroundImage =
        "url(" + previewPic.src + ")";
    /*
    2) Change the text  of the div with the id = "image" 
    to the alt text of the preview image 
    */
    document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
    /* In this function you should 
   1) Update the url for the background image of the div with the id = "image" 
   back to the orginal-image.  You can use the css code to see what that original URL was*/
    document.getElementById("image").style.backgroundImage = "";
    /*
    2) Change the text  of the div with the id = "image" 
    back to the original text.  You can use the html code to see what that original text was
    */
    document.getElementById("image").innerHTML = 'Hover over an image below to display here.';


}
function TabIndex(){
    var images = document.getElementsByClassName("preview");
    for(var i = 0; i < images.length; i++){
        images[i].setAttribute("tabindex", "0");
        images[i].addEventListener("focus", function() {
            console.log("FOCUS FIRED on: " + this.alt);
            this.style.border = "5px solid red";
            upDate(this);
        });
        images[i].addEventListener("blur", function() {
            this.style.border = "none";
            unDo();
        });
    }
}



window.onload = TabIndex;
