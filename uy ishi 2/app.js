setInterval(() => {
    const h1 = document.querySelector(".hour")
    const date = new Date()
    const hour = date.getHours().toString().padEnd(2, "0")
    const minutes = date.getMinutes().toString().padEnd(2, "0")
    const second = date.getSeconds().toString().padEnd(2, "0")
    h1.textContent = `${hour} : ${minutes} : ${second}`
    
}, 1000);