function calculateBirthday() {
    const birthdayInput = document.getElementById('birthday').value;


    if (!birthdayInput) {
        alert("Please enter your birthday!");
        return;
    }


    const birthDate = new Date(birthdayInput);


    const today = new Date();




    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonths = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();




    if (ageDays < 0) {
        ageMonths -= 1;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        ageDays += lastMonth.getDate();
    }


    if (ageMonths < 0) {
        ageYears -= 1;
        ageMonths += 12;
    }


    let prevBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());


    if (prevBirthday > today) {
        prevBirthday.setFullYear(prevBirthday.getFullYear() - 1);
    }




    const daysAgo = Math.floor((today - prevBirthday) / (1000 * 60 * 60 * 24));




    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());



    if (nextBirthday < today) {
        nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }



    const daysRemaining = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));




    document.getElementById('result').innerHTML = `
                <strong>Exact Age:</strong> ${ageYears} Years, ${ageMonths} Months, ${ageDays} Days<br><br>
                <strong>Previous Birthday:</strong> ${prevBirthday.toDateString()} (${daysAgo} days ago)<br><br>
                <strong>Next Birthday:</strong> ${nextBirthday.toDateString()} (${daysRemaining} days remaining)
`;
}