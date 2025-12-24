let menuIcon=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menuIcon.onclick=()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


let sections=document.querySelectorAll('section');
let navLinks=document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };

    });
    let header=document.querySelector('header');

    header.classList.toggle('sticky',window.screenY>100);
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

ScrollReveal({
    distance:'80px',
    duration:2000,
    delay:200
});

ScrollReveal().reveal('.home-content,.heading',{origin:'top'});
ScrollReveal().reveal('.home-img,.services-container,.portfolio-box,.contact form',{origin:'bottom'});
ScrollReveal().reveal('.home-content h1,.about-img',{origin:'left'});
ScrollReveal().reveal('.home-content p,.about-content',{origin:'right'});

const typed = new Typed('.multiple-text',{
    strings:[ 'Mobile app Developer','Frontend developer','Back End developer'],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});
function doPost(e){
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1"); // غيّر الاسم لو مختلف
  var data = e.parameter;

  sheet.appendRow([new Date(), data["Name"], data["Email Address"], data["Mobile Number"], data["Email Subject"], data["Your Message"]]);

  // إرسال إيميل
  MailApp.sendEmail({
    to: "ziadassem97@gmail.com",
    subject: data["Email Subject"],
    htmlBody: "<b>Name:</b> " + data["Name"] +
              "<br><b>Email:</b> " + data["Email Address"] +
              "<br><b>Mobile:</b> " + data["Mobile Number"] +
              "<br><b>Message:</b><br>" + data["Your Message"]
  });

  return ContentService.createTextOutput("Success");
}
