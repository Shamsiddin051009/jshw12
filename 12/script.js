const colorBtns = document.querySelectorAll('.color-btn');
const macImg = document.querySelector('.mac-img');
const macColor = document.querySelector('.mac-color');

colorBtns.forEach(btn => {
    btn.onclick = function() {
        
        colorBtns.forEach(b => b.classList.remove('active'));
      
        btn.classList.add('active');
        
        if (btn.dataset.color === 'gray') {
            macImg.src = 'img/spacegray.png';
            macColor.textContent = 'Gray';
        } else {
            macImg.src = 'img/silver.png';
            macColor.textContent = 'White';
        }
    }
});


const ssdBtns = document.querySelectorAll('.ssd-btn');
const macPrice = document.querySelector('.mac-price');

ssdBtns.forEach(btn => {
    btn.onclick = function() {

        ssdBtns.forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        macPrice.textContent = `$${btn.dataset.price}`;
    }
});