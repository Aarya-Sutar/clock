function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    const merideim = hours<12 ? "AM" : "PM"
    hours = hours%12 || 12
    hours = hours.toString().padStart(2,0);
    const minutes = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const currentTime = `${hours}:${minutes}:${seconds} ${merideim}`
    document.getElementById("clock").textContent = currentTime    
}
updateClock();
setInterval(updateClock,1000);