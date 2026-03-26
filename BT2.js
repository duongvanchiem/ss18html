let numberOfReturns = parseInt(
    prompt("How many book returns today?")
);
let totalReturns = 0;
let lateReturns = 0;
if (isNaN(numberOfReturns) || numberOfReturns <= 0) {
    console.log("Invalid number of book returns");
} else {
    for (let i = 1; i <= numberOfReturns; i++) {
        console.log(`--- Return #${i} ---`);
        let borrowerName = prompt("Enter borrower name:");
        let bookTitle = prompt("Enter book title:");

        let borrowedDays;
        do {
            borrowedDays = parseInt(
                prompt("Enter actual number of borrowed days (>= 1):")
            );

            if (isNaN(borrowedDays) || borrowedDays < 1) {
                console.log(
                    "Invalid input. Borrowed days must be an integer greater than or equal to 1."
                );
            }
        } while (isNaN(borrowedDays) || borrowedDays < 1);
        if (borrowedDays <= 14) {
            console.log("Returned on time");
        } else if (borrowedDays >= 15 && borrowedDays <= 21) {
            console.log("Slightly late");
            console.log("Penalty: Reminder warning");
            lateReturns++;
        } else {
            console.log("Serious overdue");
            console.log("Penalty: Official penalty record required");
            lateReturns++;
        }
        totalReturns++;
    }
    console.log("===== DAILY STATISTICS =====");
    console.log("Total number of book returns:", totalReturns);
    console.log("Number of late returns (>= 15 days):", lateReturns);
}
