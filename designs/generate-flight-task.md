# Generate Flight Task

## Requirements

- Generate flight task
    - Has a departing airport and arrival airport
        - Only from continents already unlocked by the user
        - Must be within the range of the aircraft
        - Shouldn't be too short either
        - Perhaps within 40%-90% of the aircraft's range
    - Generate a random time
    - Generate random weight load (Passenger %)
    - Generate a random flight number
    - Uses the currently equipped airplane
- Completing a task grants the flight point to the user
- Adds it to a history log

## How

### Nouns

- User
    - Flight Points
- Task
    - Departing Airport
    - Arrival Airport
    - Distance
    - Time
    - Passenger Percentage
    - Flight Number
    - Aircraft
    - Flight Points Awarded

### Verbs

- Generate Task

## Data Structures

- `User`
    - `flightPoints`
    - `currentLicense`
    - `unlockedContinents` (To check what continents are already unlocked)
- `AircraftLicense`
    - `maximumRange`
- `Task`
    - `departingAirport`
    - `arrivalAirport`
    - `distance`
    - `time`
    - `passengerPercentage`
    - `flightNumber`
    - `aircraft`
    - `flightPoints`
