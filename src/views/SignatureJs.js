import '../App.css';
const SignatureJS = () => {
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('signatureCanvas');
    const ctx = canvas.getContext('2d');

    let isDrawing = false;
    function startDrawing(e) {
      isDrawing = true;
      draw(e);
    }

    function draw(e) {
      if (!isDrawing) return;
      e.preventDefault(); // Prevents scrolling on mobile
      
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX || e.touches[0].clientX) - rect.left;
      const y = (e.clientY || e.touches[0].clientY) - rect.top;

      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000';

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    }

    function stopDrawing() {
      isDrawing = false;
      ctx.beginPath();
    }
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);

    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);

function clearSignature() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function submitSignature() {
      if (ctx.getImageData(0, 0, canvas.width, canvas.height).data.every(pixel => pixel === 0)) {
        alert("Please provide a signature first.");
        return;
      }

      const dataURL = canvas.toDataURL('image/png');
       fetch('/api/save-signature', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signatureImage: dataURL })
      })
      .then(response => response.json())
      .then(data => alert('Signature saved successfully!'))
      .catch(error => console.error('Error:', error));
    }
})
    return(
<div>
      <h2>Please Sign Below</h2>
  <canvas id="signatureCanvas" width="400" height="200"></canvas>
  
  <div class="buttons">
    <button class="clear" onclick="clearSignature()">Clear</button>
    <button class="submit" onclick="submitSignature()">Submit</button>
  </div>
   
</div>
    );
}
export default SignatureJS;