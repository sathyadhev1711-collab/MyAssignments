//using var we can reassign and declare
var gendertype = "male";
function printGender()
{
    let colour = "brown"
    if (gendertype == "male")
    {
        var age = 30
    let color = "pink"
    console.log("The value inside the if block:"+colour)
    }
    console.log("The value outside the if block:"+colour)
    console.log("The value of age outside if block is "+age)

}
printGender()
console.log("The value of gender outside the function is ",gendertype)



