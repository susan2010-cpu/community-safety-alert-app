// js/report.js
import { createReport } from './app.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reportForm');
  const getLocationBtn = document.getElementById('getLocation');
  const locationStatus = document.getElementById('locationStatus');
  const latInput = document.getElementById('lat');
  const lngInput = document.getElementById('lng');
  const message = document.getElementById('message');

  getLocationBtn && getLocationBtn.addEventListener('click', () => {
    if(!navigator.geolocation){ locationStatus.textContent = 'Geolocation not supported'; return; }
    locationStatus.textContent = 'Getting location...';
    navigator.geolocation.getCurrentPosition(pos => {
      latInput.value = pos.coords.latitude;
      lngInput.value = pos.coords.longitude;
      locationStatus.textContent = `Location set: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
    }, err => { locationStatus.textContent = 'Location denied or failed'; console.error(err); });
  });

  form && form.addEventListener('submit', async (e) => {
    e.preventDefault();
    message.textContent = 'Submitting...';
    const type = document.getElementById('type').value;
    const description = document.getElementById('description').value.trim();
    const fileEl = document.getElementById('photo');
    const file = fileEl?.files?.[0] || null;
    const lat = parseFloat(document.getElementById('lat').value || 0);
    const lng = parseFloat(document.getElementById('lng').value || 0);
    if(!lat || !lng){ message.textContent = 'Please set your location first.'; return; }
    try{
      await createReport({ type, description, lat, lng, file });
      message.textContent = 'Report submitted — thank you!';
      form.reset();
      locationStatus.textContent = 'No location yet';
    }catch(err){
      console.error(err);
      message.textContent = 'Failed to submit report — check console.';
    }
  });
});
