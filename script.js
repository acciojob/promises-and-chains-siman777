const submit = document.querySelector("#btn");

submit.addEventListener("click", (e) => {
    e.preventDefault();

    const age = document.querySelector("#age").value;
    const name = document.querySelector("#name").value.trim();

    if (age === "" || name === "") {
        alert("Please enter valid details.");
        return;
    }

    const res = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Number(age) >= 18) {
                resolve(`Welcome, ${name}. You can vote.`);
            } else {
                reject(`Oh sorry ${name}. You aren't old enough.`);
            }
        }, 4000);
    });

    res.then((data) => {
        alert(data);
    }).catch((err) => {
        alert(err);
    });
});