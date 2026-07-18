// Reusable Dice Rolling Function

function rollDice(sides){

    return Math.floor(Math.random() * sides) + 1;

}



// Rolls the dice selected by the user

function rollSelectedDice(){

    const sides = Number(
        document.getElementById("dice").value
    );


    const result = rollDice(sides);


    document.getElementById("result").innerHTML =
        "You rolled: " + result;

}



// Unit Tests

function testRollDice(){


    console.log("Running Dice Generator Tests...");



    // Test D6

    for(let i = 0; i < 100; i++){

        let roll = rollDice(6);

        console.assert(
            roll >= 1 && roll <= 6,
            "D6 test failed"
        );

    }



    // Test D10

    for(let i = 0; i < 100; i++){

        let roll = rollDice(10);

        console.assert(
            roll >= 1 && roll <= 10,
            "D10 test failed"
        );

    }



    // Test D20

    for(let i = 0; i < 100; i++){

        let roll = rollDice(20);

        console.assert(
            roll >= 1 && roll <= 20,
            "D20 test failed"
        );

    }


    console.log("All tests passed!");

}


// Automatically run tests

testRollDice();