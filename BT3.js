while (true) {
    let hasRequest = prompt(
        "Is there a new extension request? (yes/no)"
    );
    if (!hasRequest) {
        console.log("Program ended.");
        break;
    }

    hasRequest = hasRequest.toLowerCase();
    if (hasRequest === "no") {
        console.log("No more extension requests. Program stopped.");
        break;
    }
    if (hasRequest !== "yes") {
        console.log("Invalid input. Please enter 'yes' or 'no'.");
        continue;
    }
    console.log("=== New Extension Request ===");
    let readerName = prompt("Enter reader name:");
    let bookTitle = prompt("Enter book title:");
    let currentDays;
    let extraDays;
    do {
        currentDays = parseInt(
            prompt("Enter current borrowed days (>= 1):")
        );
    } while (isNaN(currentDays) || currentDays < 1);
    do {
        extraDays = parseInt(
            prompt("Enter additional days to extend (>= 1):")
        );
    } while (isNaN(extraDays) || extraDays < 1);

    let totalDays = currentDays + extraDays;
    if (totalDays > 60) {
        console.log(
            "Extension denied: Total borrowing time exceeds 60 days maximum"
        );
    } else if (currentDays > 45) {
        console.log(
            "Extension denied: Borrowed for too long (>45 days)"
        );
    } else if (totalDays <= 30) {
        console.log("Extension approved");
    } else {
        console.log(
            "Extension denied: Conditions not satisfied"
        );
    }

    console.log("-----------------------------");
}

