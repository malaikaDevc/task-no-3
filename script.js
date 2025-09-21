// Alert Button Functionality
document.getElementById('alertBtn').addEventListener('click', function() {
  alert('Welcome to FreshWear! Explore our latest collection now.');
});

// Image Slider Functionality
const images = [
  'https://picsum.photos/id/1011/800/400',
  'https://picsum.photos/id/1012/800/400',
  'https://picsum.photos/id/1013/800/400',
  'https://picsum.photos/id/1014/800/400',
  'https://picsum.photos/id/1015/800/400',
  'https://picsum.photos/id/1016/800/400',

  'https://picsum.photos/id/1018/800/400',
];
let index = 0;

function nextImage() {
  index = (index + 1) % images.length;
  document.getElementById('sliderImage').src = images[index];
}

function prevImage() {
  index = (index - 1 + images.length) % images.length;
  document.getElementById('sliderImage').src = images[index];
}

// Form Validation Functionality
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let message = document.getElementById('message').value.trim();

  if(name === '' || email === '' || message === '') {
    alert('All fields are required!');
  } else if(!validateEmail(email)) {
    alert('Please enter a valid email address.');
  } else {
    alert('Thank you for contacting us! We will get back to you soon.');
    this.reset();
  }
});

function validateEmail(email) {
  const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return re.test(email);
}
