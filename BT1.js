let numberOfBorrowings = parseInt(
    prompt("How many book borrowings today?")
);
let totalBorrowings = 0;
if (isNaN(numberOfBorrowings) || numberOfBorrowings <= 0) {
    console.log("Invalid number of borrowings");
} else {
    for (let i = 1; i <= numberOfBorrowings; i++) {
        console.log(`--- Borrowing #${i} ---`);

        let borrowerName = prompt("Enter borrower name:");
        let bookTitle = prompt("Enter book title:");
        let borrowingDays = parseInt(
            prompt("Enter number of borrowing days (1 - 30):")
        );
        if (borrowingDays > 14) {
            console.log(
                "Warning: Borrowing period exceeds the allowed limit (maximum 14 days)"
            );
        } else if (borrowingDays >= 1 && borrowingDays <= 14) {
            console.log("Borrowing successful");
        } else {
            console.log("Invalid number of borrowing days");
            continue; 
        }

        totalBorrowings++;
    }
    console.log("===== DAILY SUMMARY =====");
    console.log("Total number of borrowings:", totalBorrowings);
}
