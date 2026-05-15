//Data for distance from earth for each planet - https://theplanets.org/distances-between-planets/ 
//Data for time found at for an Ion A - https://sten.astronomycafe.net/how-long-does-it-take-to-get-to-each-of-the-planets/
var planetDataList = [
{planet: "Mercury", distanceAU:  0.61 ,distanceMi: 56974146, time: 22 },
{planet: "Venus", distanceAU: 0.28 ,distanceMi: 25724767 , time:43}, 
{planet: "Mars", distanceAU: 0.52 ,distanceMi: 48678219 , time:90 }, 
{planet: "Jupiter", distanceAU: 4.2  ,distanceMi: 390674710, time:303 }, 
{planet: "Saturn", distanceAU: 8.52 ,distanceMi: 792248270, time:547.5 }, 
{planet: "Uranus", distanceAU: 18.21 ,distanceMi: 1692662530, time:1131.5 }, 
{planet: "Neptune", distanceAU: 29.09 ,distanceMi: 2703959960, time:1788.5 }];

//Variables used within the program
var userPlanet; 
var crewSize;
var distanceUnit;
var destinationData = [];
var totalFuel; 
var meals;
var textOutput;
var distanceOutput;

// Runs when a user clicks the calculate button 
// Pulls in the selected information by the user from the dropdown boxes and input box
// Checks to make sure each field is filled in before making a calculation 
// If each field is filled in, find the data for the selected planet, and display the data based on that planet
onEvent("calculateButton", "click", function( ) { 
  userPlanet = getText("planetInputDropdown");
  crewSize = getNumber("crewSizeInput");
  distanceUnit = getText("distanceUnitsDropDown");
 
  if(userPlanet == "Choose Your Destination" || isNaN(crewSize) || distanceUnit == "Choose the distance units"){
    setText("planetStatOutput", "Please fill in all boxes to get a calculation");
  }else if(crewSize < 0){
    setText("planetStatOutput", "Please enter a number larger than or equal to 0");
  }else{ 
    displayData(findPlanetData(userPlanet), crewSize, distanceUnit);
  } 
 
});

// Iterates through each planet in the planetDataList until the user's planetName equals that planet's data
// Returns the data for the user's destination

function findPlanetData(planetName){
  for (var i = 0; i<planetDataList.length; i++){
    if(planetName == planetDataList[i].planet){
      destinationData = planetDataList[i];
      return destinationData;
    }
  }
}

// First calculates the amount of meals need for the mission based on crewsize 
// Then estimates how much fuel will be need for the mission based on the distance and a conversion factor
// Analyzes which unit the user wants displayed for distance and stores that distance 
// Display the text to the user based on each piece of data
  //0.00005 constant derived from how much fuel it could take to get to Mars

function displayData(destination, crewSize, distanceUnit){
  meals = Math.round(destination.time*3*crewSize);
  totalFuel = 0.00005*destination.distanceMi;  
  if(distanceUnit == "AU"){
    distanceOutput = destination.distanceAU; 
  }else{
        distanceOutput = destination.distanceMi; 
}
  textOutput = "You are traveling to " + destination.planet +"!" + "\n" 
  + "\n" +
  "It is " + distanceOutput + " " + distanceUnit + " away" + "\n"
  + "\n" +
  "Your mission will use about " + totalFuel + " metric tons of fuel" + "\n" 
  + "\n" +  
  "It will take " + destination.time + " days" + "\n" 
  + "\n" +
  "You will need to bring " + meals + " meals to feed the crew";
  setText("planetStatOutput", textOutput);
}

//All code is student generated, 
//Claude AI was used for minimal brainstorming, debugging, 
//and generic explanation of using objects in an array. 
//Classmate Tegan helped with a small amount of UI design

















