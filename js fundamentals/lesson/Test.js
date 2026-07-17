//if familySize is four or less and the planned distance to drive is less than 200 miles, the function should return "Tesla"

//if familySize is four or less and the planned distance to drive is 200 or more, the function should return "Toyota Camry"

//if familySize is more than four, the function should return "Minivan"



let familySize = 4;
let plannedDistance =400;
function recommendedCar(familySize ,plannedDistance){
    if (familySize <= 4 && plannedDistance < 200){
        return "Tesla";
    }    else if (familySize <= 4 && plannedDistance >= 200){
        return "Toyota Camry";
    }    else if (familySize > 4){

        return "Minivan";
        }
    }
console.log(recommendedCar(familySize, plannedDistance));