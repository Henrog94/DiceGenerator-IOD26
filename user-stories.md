# DevsInc Dice Generator - User Stories


## User Story 1: Select Dice

**As a tabletop gamer, I want to select different dice types so that I can roll the correct dice for my game.**


### Acceptance Criteria:

- The user can select different dice.
- Available dice include:
  - D4
  - D6
  - D8
  - D10
  - D12
  - D20
- The selected dice determines the possible roll results.



---


## User Story 2: Roll Dice

**As a tabletop gamer, I want to click a button to roll my selected dice so that I can receive a random result.**


### Acceptance Criteria:

- User can click the Roll Dice button.
- The system generates a random number.
- The result is displayed on the webpage.



---


## User Story 3: Reusable Dice Function

**As a developer, I want a reusable dice function so that I can support multiple dice types without rewriting code.**


### Acceptance Criteria:

- The function accepts the number of sides as an argument.
- The function returns a number between 1 and the number of sides.



---


## User Story 4: Dice Function Testing

**As a developer, I want unit tests for the dice function so that I can verify the program works correctly.**


### Acceptance Criteria:

- D6 rolls are tested.
- D10 rolls are tested.
- D20 rolls are tested.
- Results must always stay within the correct range.
