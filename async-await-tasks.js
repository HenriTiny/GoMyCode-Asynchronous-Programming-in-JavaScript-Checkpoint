// Task 01: Iterating with Async/Await
// Helper function for delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Async function to iterate through array
async function iterateWithAsyncAwait(values) {
    for (const value of values) {
        console.log(value);
        await delay(1000); // wait 1 second
    }
}

// Example usage
iterateWithAsyncAwait([1, 2, 3, 4]);


// Task 02 Awaiting a Call
// Simulated API function
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data fetched successfully!");
        }, 2000);
    });
}

// Async function using await
async function awaitCall() {
    const data = await fetchData();
    console.log(data);
}

// Example usage
awaitCall();

// Task 03: Handling Errors with Async/Await
// Simulated API function with possible error
function fetchDataWithError() {
    return new Promise((resolve, reject) => {
        const success = false;

        setTimeout(() => {
            if (success) {
                resolve("Data fetched successfully!");
            } else {
                reject("API request failed");
            }
        }, 2000);
    });
}

// Async function with error handling
async function awaitCall() {
    try {
        const data = await fetchDataWithError();
        console.log(data);
    } catch (error) {
        console.log("Something went wrong while fetching data.");
        console.log("Error:", error);
    }
}

// Example usage
awaitCall();