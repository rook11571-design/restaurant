export default function contact(){
    const container = document.querySelector('#content');
    const staffList = [
    {
        "name": 'Mama Bear',
        "position": "Chef",
        "phone no": "555-555-5554",
        "email": 'totallyRealEmail@notFake.com'
    },
    {
        "name": 'Papa Bear',
        "position": "Manager",
        "phone no": "555-555-5555",
        "email": 'perfectlyRealEmail@notFake.com'
    },
    {
        "name": 'Baby Bear',
        "position": "Waiter",
        "phone no": "555-555-5556",
        "email": 'totallyRealEmail@notFake.com'
    }
    ]
    if (!document.querySelector('#contact-container')) {
        container.querySelectorAll('div').forEach((div)=>{
            if(!div.classList.contains('contact')){
                div.style.display = 'none';
            }
        })
        const contactContainer = document.createElement('div');
        contactContainer.id = 'contact-container';
        contactContainer.classList.add('contact');
        const headingContainer = document.createElement('div');
        headingContainer.classList.add('heading-container');
        const heading = document.createElement('div');
        const h1 = document.createElement('h1');
        heading.classList.add('heading');
        h1.textContent = "Contact Us";

        heading.appendChild(h1);
        headingContainer.appendChild(heading);
        contactContainer.appendChild(headingContainer);
    //heading
    
    for (let item of staffList){
        const staffOuter = document.createElement('div');
        staffOuter.classList.add('comb-outer');
        const staffInner = document.createElement('div');
        staffInner.classList.add('comb-inner');
        const staffName = document.createElement('h3');
        staffName.classList.add('staff-name');
        staffName.textContent = item["name"];
        const staffPosition = document.createElement('p');
        staffPosition.textContent = item["position"];
        const staffPhone = document.createElement('p');
        staffPhone.textContent = item["phone no"];
        const staffEmail = document.createElement('p');
        staffEmail.textContent = item["email"];

        staffInner.appendChild(staffName);
        staffInner.appendChild(staffPosition);
        staffInner.appendChild(staffPhone);
        staffInner.appendChild(staffEmail);
        staffOuter.appendChild(staffInner);
        contactContainer.appendChild(staffOuter);
        container.appendChild(contactContainer);
    }
    }
    else if(container.querySelector('div')){
        container.querySelectorAll('div').forEach((div)=>{
            div.style.display = 'none';
        })
        const contact = document.querySelector('#contact-container');
        contact.style.display = 'block';
        contact.querySelectorAll('div').forEach((div)=>{
            div.style.display = 'block';
        })
    }
}