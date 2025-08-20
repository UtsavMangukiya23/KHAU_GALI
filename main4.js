
  document.addEventListener("DOMContentLoaded", function() {
    const addressForm = document.getElementById("addressForm");
  
    addressForm.addEventListener("submit", function(event){
      event.preventDefault();
      
      const formData = new FormData(this);
      const addressData = Object.fromEntries(formData);
      
      // Simulate sending data to a server
      console.log("Sending data to server:", addressData);
      
      // Simulate successful submission
      alert("Address submitted successfully!");
      this.reset(); // Clear the form
    });
  });
  
  


  