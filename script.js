// Simple JS for EcoGuard demo
document.addEventListener('DOMContentLoaded',function(){
  var form = document.getElementById('reportForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var loc = document.getElementById('location').value || 'Unknown location';
      // Fake processing delay
      setTimeout(function(){
        var msg = document.getElementById('message');
        if(msg){
          msg.hidden = false;
          msg.textContent = '✅ Thank you! The cleaning team has been notified for: ' + loc;
        }
        alert('✅ Thank you! The cleaning team has been notified.');
        form.reset();
      },600);
    });
  }
});
