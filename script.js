document.getElementById("akanForm").addEventListener("submit", function (e) { e.preventDefault(); 
    const day = Number(document.getElementById("day").value); 
    const month = Number(document.getElementById("month").value); 
    const year = Number(document.getElementById("year").value);
     const gender = document.querySelector('input[name="gender"]:checked'); 
     const result = document.getElementById("result"); if (!day || !month || !year || !gender) { alert("Please fill in all fields correctly.");
         return; } const date = new Date(year, month - 1, day); 


         if ( date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day ) { alert("Invalid date entered.");
             return; } const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
              const maleNames = ["Kwasi","Kwadwo","Kwabena","Kwaku","Yaw","Kofi","Kwame"]; 
              const femaleNames = ["Akosua","Adwoa","Abenaa","Akua","Yaa","Afua","Ama"];
               const dayIndex = date.getDay(); 
               const akanName = gender.value === "male" ? maleNames[dayIndex] : femaleNames[dayIndex]; 
               result.textContent = `✨ You were born on a ${days[dayIndex]}. Your Akan name is ${akanName}!`;
                result.classList.add("show"); document.getElementById("akanForm").reset(); });