
(() => {
    'use strict'
  
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')
  
    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }
  
        form.classList.add('was-validated')
      }, false)
    })
  })()


    let taxSwitch =document.getElementById("flexSwitchCheckDefault");
    taxSwitch.addEventListener("click",()=>{
        let taxinfo =document.getElementsByClassName("tax-info")
        for(info of taxinfo){
            if(info.style.display !="inline"){
                info.style.display="inline";
            }else{
                info.style.display="none";
            }
        
        }
    });

    //option flow
    const container = document.querySelector(".flow");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
  
    const scrollAmount = 100; // Adjust based on how far you want to scroll
  
    nextBtn.addEventListener("click", () => {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  
    prevBtn.addEventListener("click", () => {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });

    //search
    
    document.getElementById("send").addEventListener("click", function() {
      filterPosts();
  });
  
//the serach function/////////////////////////////////////////////////////
function filterPosts() {
  console.log("Filter function called!");

  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  let hasResults = false; // Flag to check if there are matches
    let noResultsMessage = document.getElementById("no-results");
  // console.log("Search input:", searchInput);

  const listingCards = document.querySelectorAll('.listinglink');
  // console.log("Total listings:", listingCards.length);

  listingCards.forEach(card => {
      const titleElement = card.querySelector('#listing-title');
      const countryElement = card.querySelector('.listing-country');
      const locationElement = card.querySelector('.listing-location');

      const title = titleElement ? titleElement.innerText.toLowerCase() : "";
      const country = countryElement ? countryElement.innerText.toLowerCase() : "";
      const location = locationElement ? locationElement.innerText.toLowerCase() : "";

      console.log(`Title: ${title}, Country: ${country}, Location: ${location}`);

      if (title.includes(searchInput) || country.includes(searchInput) || location.includes(searchInput)) {
          card.style.display = 'block';
      } else {
          card.style.display = 'none';

      }
  });

  
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// flow option filter

document.getElementById("filters").addEventListener("click", function(event) {
  event.stopPropagation(); // Prevent bubbling issues
  
  const filterDiv = event.target.closest(".filter");
  if (!filterDiv) return; // Ensure only .filter elements trigger the function

  const selectedCategory = filterDiv.getAttribute("data-category");
  if (!selectedCategory) return;

  // Prevent double execution by removing existing active state
  if (filterDiv.classList.contains("active")) {
      filterDiv.classList.remove("active");
      resetFilters(); // Optional: function to reset all listings
      return;
  }

  // Remove 'active' from other filters
  document.querySelectorAll(".filter").forEach(f => f.classList.remove("active"));
  filterDiv.classList.add("active");

  filterOptions(selectedCategory);
});



function filterOptions(selectedCategory) {
  console.log("Filter function called with category:", selectedCategory);

  const listingCards = document.querySelectorAll('.listinglink');
  console.log("Total listings:", listingCards.length);

  // Define category keywords
  const categoryKeywords = {
    "trending":["luxury" ,"forest","beach","villa","castle"],
      "beach": ["beach", "coast", "sea", "ocean", "shore", "sand", "waves", "seaside", "bay", "tropical", "island", "resort"],
      "mountain": ["mountain", "hill", "peak", "rocky", "altitude", "summit", "highlands", "hiking", "cliff", "valley"],
      "rooms": ["room", "hotel", "stay", "apartment", "villa", "suite", "lodge", "guesthouse", "motel", "hostel"],
      "historical": ["historical", "monument", "ancient", "heritage", "fort", "castle", "ruins", "temple", "museum", "cathedral"],
      "swimming": ["swimming", "pool", "water", "dive", "beachfront", "lake", "river", "snorkeling", "scuba", "lagoon"],
      "camping": ["camping", "lake", "tent", "outdoor", "wilderness", "campfire", "forest", "adventure", "nature", "glamping", "backpacking"],
      "artic": ["artic", "snow", "ice", "icy", "polar", "frozen", "iceberg", "cold", "glacier", "winter"],
      "farm": ["farm", "barn", "cattle", "ranch", "countryside", "homestead", "agriculture", "pasture", "meadow", "village"],
      "lake": ["lake", "waterfront", "dock", "boating", "fishing", "cabin", "island", "kayaking", "serene", "lakehouse"],
      "desert": ["desert", "dune", "sand", "cactus", "oasis", "camel", "rocky"],
      "forest": ["forest", "woods", "trees", "jungle", "greenery", "cabin", "nature", "wildlife", "trail", "loghouse"],
      "city": ["city", "urban", "downtown", "metropolitan", "skyscraper", "business", "shopping", "nightlife", "apartment", "luxury"],
      "luxury": ["luxury", "castle", "mansion", "villa", "penthouse", "expensive", "high-end", "resort", "private", "exclusive", "5-star"],
      "boathouse": ["boathouse", "houseboat", "floating", "dock", "waterfront", "sailing", "marina", "yacht", "fishing"],
      "castle": ["castle", "medieval", "fortress", "kingdom", "chateau", "royal", "palace", "stone", "historic", "tower"],
      "treehouse": ["treehouse", "canopy", "forest", "wooden", "eco", "nature", "adventure", "jungle"],
      "cave": ["cave", "underground", "rock", "hidden", "mystic", "nature", "stone", "dark", "secluded", "ancient"],
      "ski": ["ski", "snow", "mountain", "lodge", "resort", "winter", "cold", "ice"],
  };

  // Ensure category exists
  const keywords = categoryKeywords[selectedCategory] || [];

  listingCards.forEach(card => {
      const descriptionElement = card.querySelector('.listing-description');
      const titleElement = card.querySelector('#listing-title');
      const countryElement = card.querySelector('.listing-country');
      const locationElement = card.querySelector('.listing-location');

      const description = descriptionElement?.innerText.trim().toLowerCase() || "";
      const title = titleElement?.innerText.trim().toLowerCase() || "";
      const country = countryElement?.innerText.trim().toLowerCase() || "";
      const location = locationElement?.innerText.trim().toLowerCase() || "";

      console.log(`Checking: ${description}, ${title}, ${country}, ${location}`);

      // Check if any keyword matches
      let isMatch = keywords.some(keyword =>
          description.includes(keyword) || 
          title.includes(keyword) || 
          country.includes(keyword) || 
          location.includes(keyword)
      );

      // Show/hide listing based on match
      card.style.display = isMatch ? 'block' : 'none';
  });
}


//////////////////////////////////////////////////
// map

    document.addEventListener("DOMContentLoaded", function () {
        // Extract and validate coordinates from EJS
        const coordinatesRaw = JSON.stringify(show.geometry.coordinates) ;

        // Ensure coordinates are valid
        if (!Array.isArray(coordinatesRaw) || coordinatesRaw.length !== 2 || isNaN(coordinatesRaw[0]) || isNaN(coordinatesRaw[1])) {
            console.error("Invalid coordinates:", coordinatesRaw);
            return;
        }

        const coordinates = [coordinatesRaw[0], coordinatesRaw[1]]; // Assign valid coordinates

        // Initialize the map
        const map = new maplibregl.Map({
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: coordinates,
            zoom: 10,
            container: "map",
        });

        // Add a marker at the given coordinates
        new maplibregl.Marker().setLngLat(coordinates).addTo(map);
    });










