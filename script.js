let imgElement = new Image();
let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

document.getElementById('imageInput').onchange = function(e){
  let reader = new FileReader();
  reader.onload = function(event){
    imgElement.src = event.target.result;
  }
  reader.readAsDataURL(e.target.files[0]);
};

imgElement.onload = function(){
  canvas.width = imgElement.width;
  canvas.height = imgElement.height;
  ctx.drawImage(imgElement,0,0);
};

function analyze(){
  let src = cv.imread(canvas);
  let gray = new cv.Mat();
  let blur = new cv.Mat();
  let thresh = new cv.Mat();
  let contours = new cv.MatVector();
  let hierarchy = new cv.Mat();

  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  cv.GaussianBlur(gray, blur, new cv.Size(5,5), 0);
  cv.threshold(blur, thresh, 120, 255, cv.THRESH_BINARY_INV);

  cv.findContours(thresh, contours, hierarchy, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);

  let fine = 0;
  let coarse = 0;

  for(let i=0; i<contours.size(); i++){
    let cnt = contours.get(i);
    let area = cv.contourArea(cnt);

    if(area < 20) continue;

    if(area < 150){
      fine++;
    } else {
      coarse++;
    }
  }

  document.getElementById("fine").innerText = fine;
  document.getElementById("coarse").innerText = coarse;

  let total = fine + coarse;
  let ratio = total>0 ? (fine/total).toFixed(2) : 0;
  document.getElementById("ratio").innerText = ratio;

  src.delete(); gray.delete(); blur.delete(); thresh.delete();
  contours.delete(); hierarchy.delete();
}