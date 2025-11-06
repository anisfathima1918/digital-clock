    function updateClock() {
      const now = new Date();

      // Time
      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      const ampm = hours >= 12 ? 'PM' : 'AM';

      hours = hours % 12;
      hours = hours ? hours : 12; // convert '0' to '12'
      const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;

      // Date
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const dateStr = now.toLocaleDateString('en-US', options);

      document.getElementById('time').textContent = timeStr;
      document.getElementById('date').textContent = dateStr;
    }

    // Update every second
    setInterval(updateClock, 1000);
    updateClock(); // Initial call
